import os
import tempfile
import torch
from transformers import AutoProcessor, MusicgenForConditionalGeneration
import scipy.io.wavfile as wavfile

class MusicService:
    def __init__(self):
        self.temp_dir = tempfile.mkdtemp()
        os.makedirs(self.temp_dir, exist_ok=True)
        
        # Initialize MusicGen lazily
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self.processor = None
        self.model = None
    
    def _load_musicgen(self):
        if self.model is None:
            self.processor = AutoProcessor.from_pretrained("facebook/musicgen-small")
            self.model = MusicgenForConditionalGeneration.from_pretrained("facebook/musicgen-small")
            self.model.to(self.device)
    
    def generate_music(self, prompt: str, duration: int = 10) -> str:
        # Load model on demand
        self._load_musicgen()
        
        # Process prompt
        inputs = self.processor(
            text=[prompt],
            padding=True,
            return_tensors="pt"
        ).to(self.device)
        
        # Generate audio
        with torch.no_grad():
            audio_values = self.model.generate(
                **inputs,
                max_new_tokens=duration * 50,  # Approximate tokens per second
                do_sample=True,
                guidance_scale=3.0
            )
        
        # Convert to numpy and save
        audio_np = audio_values[0, 0].cpu().numpy()
        sample_rate = self.model.config.audio_encoder.sampling_rate
        
        # Normalize and convert to int16
        audio_np = audio_np / max(abs(audio_np.max()), abs(audio_np.min()))
        audio_np = (audio_np * 32767).astype('int16')
        
        output_path = os.path.join(self.temp_dir, f"generated_{hash(prompt) % 10000}.wav")
        wavfile.write(output_path, sample_rate, audio_np)
        
        return output_path