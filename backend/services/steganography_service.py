import os
import zlib
import struct
import hashlib
import random
import tempfile
from PIL import Image
import numpy as np
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import wave

MAGIC = b'STG1'
VERSION = 1

class SteganographyService:
    def __init__(self, temp_dir=None):
        self.temp_dir = temp_dir or tempfile.mkdtemp()
        os.makedirs(self.temp_dir, exist_ok=True)
    
    def derive_prng_seed(self, stego_key: bytes) -> int:
        return int.from_bytes(hashlib.sha256(stego_key).digest()[:8], 'big')
    
    def build_payload(self, plaintext: bytes, aes_key: bytes) -> bytes:
        compressed = zlib.compress(plaintext)
        aesgcm = AESGCM(aes_key)
        iv = os.urandom(12)
        ciphertext = aesgcm.encrypt(iv, compressed, None)
        tag = ciphertext[-16:]
        ct = ciphertext[:-16]
        payload = MAGIC + bytes([VERSION]) + struct.pack('>I', len(ct)) + iv + tag + ct
        return payload
    
    def parse_payload(self, payload: bytes):
        if payload[:4] != MAGIC:
            raise ValueError("Invalid payload format")
        ver = payload[4]
        length = struct.unpack('>I', payload[5:9])[0]
        iv = payload[9:21]
        tag = payload[21:37]
        ct = payload[37:37+length]
        return iv, tag, ct
    
    def bytes_to_bits(self, b: bytes):
        for byte in b:
            for i in range(7, -1, -1):
                yield (byte >> i) & 1
    
    def bits_to_bytes(self, bits):
        b = bytearray()
        accum = 0
        cnt = 0
        for bit in bits:
            accum = (accum << 1) | bit
            cnt += 1
            if cnt == 8:
                b.append(accum)
                accum = cnt = 0
        if cnt:
            accum <<= (8 - cnt)
            b.append(accum)
        return bytes(b)
    
    def encrypt_image(self, message: str, password: str, cover_path: str) -> str:
        # Generate AES key from password
        aes_key = hashlib.sha256(password.encode()).digest()
        stego_key = hashlib.sha256((password + "_stego").encode()).digest()
        
        # Build payload
        payload = self.build_payload(message.encode(), aes_key)
        
        # Load and process image
        img = Image.open(cover_path).convert('RGB')
        arr = np.array(img)
        h, w, c = arr.shape
        total_channels = h * w * c
        
        payload_bits = list(self.bytes_to_bits(payload))
        if len(payload_bits) > total_channels:
            raise ValueError("Message too large for cover image")
        
        # LSB matching with PRNG
        indices = list(range(total_channels))
        rnd = random.Random(self.derive_prng_seed(stego_key))
        rnd.shuffle(indices)
        
        flat = arr.flatten()
        for i, pos in enumerate(indices[:len(payload_bits)]):
            desired_bit = payload_bits[i]
            cur_val = int(flat[pos])
            cur_lsb = cur_val & 1
            
            if cur_lsb != desired_bit:
                if cur_val == 255:
                    flat[pos] = cur_val - 1
                elif cur_val == 0:
                    flat[pos] = cur_val + 1
                else:
                    if rnd.random() < 0.5:
                        flat[pos] = cur_val + 1
                    else:
                        flat[pos] = cur_val - 1
        
        # Save result
        stego_arr = flat.reshape((h, w, c)).astype(np.uint8)
        output_path = os.path.join(self.temp_dir, f"encrypted_{os.path.basename(cover_path)}")
        Image.fromarray(stego_arr).save(output_path, 'PNG')
        
        return output_path
    
    def decrypt_image(self, password: str, stego_path: str) -> str:
        # Generate keys
        aes_key = hashlib.sha256(password.encode()).digest()
        stego_key = hashlib.sha256((password + "_stego").encode()).digest()
        
        # Load image
        img = Image.open(stego_path).convert('RGB')
        arr = np.array(img).flatten()
        
        # Extract header first to get payload length
        indices = list(range(arr.size))
        rnd = random.Random(self.derive_prng_seed(stego_key))
        rnd.shuffle(indices)
        
        # Extract header (37 bytes = 296 bits)
        header_bits = []
        for pos in indices[:296]:
            header_bits.append(int(arr[pos]) & 1)
        
        header = self.bits_to_bytes(header_bits)
        if header[:4] != MAGIC:
            raise ValueError("Invalid password or corrupted image")
        
        length = struct.unpack('>I', header[5:9])[0]
        total_payload_bits = (37 + length) * 8
        
        # Extract full payload
        payload_bits = []
        for pos in indices[:total_payload_bits]:
            payload_bits.append(int(arr[pos]) & 1)
        
        payload = self.bits_to_bytes(payload_bits)
        
        # Decrypt
        iv, tag, ct = self.parse_payload(payload)
        aesgcm = AESGCM(aes_key)
        compressed = aesgcm.decrypt(iv, ct + tag, None)
        message = zlib.decompress(compressed)
        
        return message.decode()
    
    def encrypt_audio(self, message: str, password: str, cover_path: str) -> str:
        # Generate keys
        aes_key = hashlib.sha256(password.encode()).digest()
        stego_key = hashlib.sha256((password + "_stego").encode()).digest()
        
        # Build payload
        payload = self.build_payload(message.encode(), aes_key)
        
        # Load audio
        with wave.open(cover_path, 'rb') as wav:
            frames = wav.readframes(wav.getnframes())
            params = wav.getparams()
        
        # Convert to numpy array (make writable copy)
        audio_data = np.frombuffer(frames, dtype=np.int16).copy()
        payload_bits = list(self.bytes_to_bits(payload))
        
        if len(payload_bits) > len(audio_data):
            raise ValueError("Message too large for cover audio")
        
        # LSB embedding with PRNG
        indices = list(range(len(audio_data)))
        rnd = random.Random(self.derive_prng_seed(stego_key))
        rnd.shuffle(indices)
        
        for i, pos in enumerate(indices[:len(payload_bits)]):
            desired_bit = payload_bits[i]
            cur_val = int(audio_data[pos])
            cur_lsb = cur_val & 1
            
            if cur_lsb != desired_bit:
                if cur_val == 32767:
                    audio_data[pos] = cur_val - 1
                elif cur_val == -32768:
                    audio_data[pos] = cur_val + 1
                else:
                    if rnd.random() < 0.5:
                        audio_data[pos] = cur_val + 1
                    else:
                        audio_data[pos] = cur_val - 1
        
        # Save result
        output_path = os.path.join(self.temp_dir, f"encrypted_{os.path.basename(cover_path)}")
        with wave.open(output_path, 'wb') as wav_out:
            wav_out.setparams(params)
            wav_out.writeframes(audio_data.tobytes())
        
        return output_path
    
    def decrypt_audio(self, password: str, stego_path: str) -> str:
        # Generate keys
        aes_key = hashlib.sha256(password.encode()).digest()
        stego_key = hashlib.sha256((password + "_stego").encode()).digest()
        
        # Load audio
        with wave.open(stego_path, 'rb') as wav:
            frames = wav.readframes(wav.getnframes())
        
        audio_data = np.frombuffer(frames, dtype=np.int16).copy()
        
        # Extract header
        indices = list(range(len(audio_data)))
        rnd = random.Random(self.derive_prng_seed(stego_key))
        rnd.shuffle(indices)
        
        # Extract header (37 bytes = 296 bits)
        header_bits = []
        for pos in indices[:296]:
            header_bits.append(int(audio_data[pos]) & 1)
        
        header = self.bits_to_bytes(header_bits)
        if header[:4] != MAGIC:
            raise ValueError("Invalid password or corrupted audio")
        
        length = struct.unpack('>I', header[5:9])[0]
        total_payload_bits = (37 + length) * 8
        
        # Extract full payload
        payload_bits = []
        for pos in indices[:total_payload_bits]:
            payload_bits.append(int(audio_data[pos]) & 1)
        
        payload = self.bits_to_bytes(payload_bits)
        
        # Decrypt
        iv, tag, ct = self.parse_payload(payload)
        aesgcm = AESGCM(aes_key)
        compressed = aesgcm.decrypt(iv, ct + tag, None)
        message = zlib.decompress(compressed)
        
        return message.decode()