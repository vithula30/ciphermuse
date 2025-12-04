import os
import tempfile
import torch
from diffusers import StableDiffusionPipeline
from PIL import Image
import onnxruntime as ort
import numpy as np

class ImageService:
    def __init__(self):
        self.temp_dir = tempfile.mkdtemp()
        os.makedirs(self.temp_dir, exist_ok=True)
        
        # Model paths
        self.models_dir = os.path.join(os.path.dirname(__file__), '../../models')
        self.sd_model_path = os.path.join(self.models_dir, 'v1-5-pruned-emaonly-fp16.safetensors')
        self.vae_path = os.path.join(self.models_dir, 'vae-ft-mse-840000-ema-pruned.safetensors')
        self.swinir_path = os.path.join(self.models_dir, 'SwinIR.onnx')
        
        # Initialize models
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self.pipe = None
        self.upscaler = None
        self._load_upscaler()
    
    def _load_upscaler(self):
        try:
            self.upscaler = ort.InferenceSession(self.swinir_path, providers=['CPUExecutionProvider'])
        except Exception as e:
            print(f"Warning: Could not load SwinIR upscaler: {e}")
            self.upscaler = None
    
    def _load_sd_pipeline(self):
        if self.pipe is None:
            # Load SD 1.5
            self.pipe = StableDiffusionPipeline.from_single_file(
                self.sd_model_path,
                torch_dtype=torch.float16 if self.device == "cuda" else torch.float32,
                use_safetensors=True
            )
            
            # Load custom VAE
            from diffusers import AutoencoderKL
            vae = AutoencoderKL.from_single_file(
                self.vae_path,
                torch_dtype=torch.float16 if self.device == "cuda" else torch.float32
            )
            self.pipe.vae = vae.to(self.device)
            self.pipe = self.pipe.to(self.device)
    
    def generate_image(self, prompt: str) -> str:
        # Load pipeline on demand
        self._load_sd_pipeline()
        
        # Generate base image
        enhanced_prompt = f"{prompt}, high quality, detailed, 8k"
        negative_prompt = "blurry, low quality, distorted, ugly"
        
        with torch.no_grad():
            image = self.pipe(
                prompt=enhanced_prompt,
                negative_prompt=negative_prompt,
                num_inference_steps=30,
                guidance_scale=8.0,
                width=1024,
                height=1024
            ).images[0]
        
        # Upscale with SwinIR if available
        # if self.upscaler:
        #upscaled_image = self._upscale_image(image)
        # else:
        upscaled_image = image
        
        # Save result
        output_path = os.path.join(self.temp_dir, f"generated_{hash(prompt) % 10000}.png")
        upscaled_image.save(output_path, 'PNG')
        
        return output_path
    
    def _upscale_image(self, image: Image.Image) -> Image.Image:
        if not self.upscaler:
            return image
            
        try:
            # Prepare image for SwinIR
            img_array = np.array(image).astype(np.float32) / 255.0
            img_array = np.transpose(img_array, (2, 0, 1))  # HWC to CHW
            img_array = np.expand_dims(img_array, axis=0)  # Add batch dimension
            
            # Run upscaling on CPU
            inputs = {self.upscaler.get_inputs()[0].name: img_array}
            outputs = self.upscaler.run(None, inputs)
            
            # Process output
            upscaled = outputs[0][0]  # Remove batch dimension
            upscaled = np.transpose(upscaled, (1, 2, 0))  # CHW to HWC
            upscaled = np.clip(upscaled * 255.0, 0, 255).astype(np.uint8)
            
            return Image.fromarray(upscaled)
        except Exception as e:
            print(f"Upscaling failed: {e}")
            return image