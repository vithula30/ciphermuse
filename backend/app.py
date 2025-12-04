from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
import tempfile
import uuid
import json
import hashlib
from werkzeug.utils import secure_filename
from services.image_service import ImageService
from services.music_service import MusicService
from services.steganography_service import SteganographyService
import logging

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create temp directory for outputs
TEMP_DIR = tempfile.mkdtemp()
os.makedirs(TEMP_DIR, exist_ok=True)

# Simple user storage (in production, use a proper database)
USERS_FILE = os.path.join(TEMP_DIR, 'users.json')
GALLERY_DIR = os.path.join(TEMP_DIR, 'gallery')
os.makedirs(GALLERY_DIR, exist_ok=True)

def load_users():
    if os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'r') as f:
            return json.load(f)
    return {}

def save_users(users):
    with open(USERS_FILE, 'w') as f:
        json.dump(users, f)

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

# Initialize services
stego_service = SteganographyService(TEMP_DIR)
image_service = None
music_service = None

try:
    from services.image_service import ImageService
    image_service = ImageService()
except Exception as e:
    logger.warning(f"Image service failed to load: {e}")

try:
    from services.music_service import MusicService
    music_service = MusicService()
except Exception as e:
    logger.warning(f"Music service failed to load: {e}")

@app.route('/api/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')
        
        if not username or not email or not password:
            return jsonify({'error': 'All fields required'}), 400
        
        users = load_users()
        
        if username in users:
            return jsonify({'error': 'Username already exists'}), 400
        
        # Check if email exists
        for user_data in users.values():
            if user_data.get('email') == email:
                return jsonify({'error': 'Email already registered'}), 400
        
        users[username] = {
            'email': email,
            'password': hash_password(password),
            'created_at': str(uuid.uuid4())
        }
        
        save_users(users)
        
        return jsonify({
            'message': 'Account created successfully',
            'username': username,
            'email': email
        })
    except Exception as e:
        logger.error(f"Registration error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')
        
        if not username or not password:
            return jsonify({'error': 'Username and password required'}), 400
        
        users = load_users()
        
        if username not in users:
            return jsonify({'error': 'Invalid credentials'}), 401
        
        user_data = users[username]
        if user_data['password'] != hash_password(password):
            return jsonify({'error': 'Invalid credentials'}), 401
        
        return jsonify({
            'message': 'Login successful',
            'username': username,
            'email': user_data['email']
        })
    except Exception as e:
        logger.error(f"Login error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/gallery/<username>', methods=['GET'])
def get_gallery(username):
    try:
        gallery_file = os.path.join(GALLERY_DIR, f'{username}.json')
        if os.path.exists(gallery_file):
            with open(gallery_file, 'r') as f:
                return jsonify(json.load(f))
        return jsonify([])
    except Exception as e:
        logger.error(f"Gallery fetch error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/gallery/<username>', methods=['POST'])
def save_gallery(username):
    try:
        data = request.get_json()
        gallery_file = os.path.join(GALLERY_DIR, f'{username}.json')
        with open(gallery_file, 'w') as f:
            json.dump(data, f)
        return jsonify({'message': 'Gallery saved'})
    except Exception as e:
        logger.error(f"Gallery save error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/styles', methods=['GET'])
def get_styles():
    return jsonify({
        'imageStyles': {
            'halloween_spooky': {'name': 'Spooky Halloween', 'prompt': 'dark haunted mansion at midnight, glowing jack-o-lanterns, eerie fog, twisted bare trees, gothic architecture, moonlight, cinematic lighting, highly detailed, 8k'},
            'halloween_gothic': {'name': 'Gothic Halloween', 'prompt': 'ancient gothic cathedral with flying bats, full blood moon, gargoyles, dramatic shadows, medieval stone architecture, mystical atmosphere, dark fantasy art, ultra detailed'},
            'halloween_witch': {'name': 'Witch Halloween', 'prompt': 'mysterious witch brewing magical potion in enchanted forest, cauldron with glowing smoke, spell books, crystal ball, ravens, magical herbs, dark fantasy, atmospheric lighting'},
            'halloween_zombie': {'name': 'Zombie Halloween', 'prompt': 'post-apocalyptic zombie graveyard scene, undead rising from graves, crumbling tombstones, dead trees, ominous storm clouds, horror movie style, cinematic composition'}
        },
        'musicStyles': {
            'spooky_ambient': {'name': 'Spooky Ambient', 'prompt': 'dark atmospheric ambient horror music with eerie drones, whispers, creaking sounds, and haunting melodies'},
            'horror_orchestral': {'name': 'Horror Orchestral', 'prompt': 'dramatic orchestral horror soundtrack with intense strings, brass stabs, timpani rolls, and spine-chilling crescendos'},
            'witch_chant': {'name': 'Witch Chant', 'prompt': 'mystical witch ritual music with ancient chanting, tribal drums, flutes, and magical atmospheric sounds'},
            'zombie_march': {'name': 'Zombie March', 'prompt': 'slow menacing zombie apocalypse music with heavy drums, distorted sounds, and apocalyptic atmosphere'}
        }
    })

@app.route('/api/generate-image', methods=['POST'])
def generate_image():
    if not image_service:
        return jsonify({'error': 'Image generation not available'}), 503
    try:
        prompt = request.form.get('imagePrompt') or request.form.get('customPrompt')
        if not prompt:
            return jsonify({'error': 'No prompt provided'}), 400
        
        output_path = image_service.generate_image(prompt)
        filename = os.path.basename(output_path)
        
        return jsonify({'imageFile': filename})
    except Exception as e:
        logger.error(f"Image generation error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/generate-music', methods=['POST'])
def generate_music():
    if not music_service:
        return jsonify({'error': 'Music generation not available'}), 503
    try:
        prompt = request.form.get('musicPrompt')
        duration = int(request.form.get('duration', 10))
        
        if not prompt:
            return jsonify({'error': 'No prompt provided'}), 400
        
        output_path = music_service.generate_music(prompt, duration)
        filename = os.path.basename(output_path)
        
        return jsonify({'musicFile': filename})
    except Exception as e:
        logger.error(f"Music generation error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/encrypt-image', methods=['POST'])
def encrypt_image():
    try:
        message = request.form.get('message')
        password = request.form.get('password')
        
        if not message or not password:
            return jsonify({'error': 'Message and password required'}), 400
        
        # Generate image
        if not image_service:
            return jsonify({'error': 'Image generation not available'}), 503
        
        prompt = request.form.get('customPrompt') or 'dark haunted mansion at midnight, glowing jack-o-lanterns, eerie fog, twisted bare trees, gothic architecture, moonlight, cinematic lighting, highly detailed, 8k'
        cover_path = image_service.generate_image(prompt)
        
        # Encrypt and embed
        output_path = stego_service.encrypt_image(message, password, cover_path)
        filename = os.path.basename(output_path)
        
        return jsonify({'encryptedImage': filename})
    except Exception as e:
        logger.error(f"Image encryption error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/decrypt-image', methods=['POST'])
def decrypt_image():
    try:
        password = request.form.get('password')
        
        if not password:
            return jsonify({'error': 'Password required'}), 400
        
        if 'encryptedImage' not in request.files:
            return jsonify({'error': 'No encrypted image provided'}), 400
        
        encrypted_file = request.files['encryptedImage']
        encrypted_path = os.path.join(TEMP_DIR, secure_filename(encrypted_file.filename))
        encrypted_file.save(encrypted_path)
        
        message = stego_service.decrypt_image(password, encrypted_path)
        
        return jsonify({'message': message})
    except Exception as e:
        logger.error(f"Image decryption error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/encrypt-audio', methods=['POST'])
def encrypt_audio():
    try:
        message = request.form.get('message')
        password = request.form.get('password')
        
        if not message or not password:
            return jsonify({'error': 'Message and password required'}), 400
        
        # Check if cover audio provided or need to generate
        if 'coverAudio' in request.files:
            cover_file = request.files['coverAudio']
            cover_path = os.path.join(TEMP_DIR, secure_filename(cover_file.filename))
            cover_file.save(cover_path)
        else:
            # Generate music if service available
            if music_service:
                prompt = request.form.get('customPrompt') or 'dark atmospheric ambient horror music with eerie drones, whispers, creaking sounds, and haunting melodies'
                cover_path = music_service.generate_music(prompt, 10)
            else:
                return jsonify({'error': 'Music generation not available - please upload a cover audio'}), 400
        
        # Encrypt and embed
        output_path = stego_service.encrypt_audio(message, password, cover_path)
        filename = os.path.basename(output_path)
        
        return jsonify({'encryptedAudio': filename})
    except Exception as e:
        logger.error(f"Audio encryption error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/decrypt-audio', methods=['POST'])
def decrypt_audio():
    try:
        password = request.form.get('password')
        
        if not password:
            return jsonify({'error': 'Password required'}), 400
        
        if 'encryptedAudio' not in request.files:
            return jsonify({'error': 'No encrypted audio provided'}), 400
        
        encrypted_file = request.files['encryptedAudio']
        encrypted_path = os.path.join(TEMP_DIR, secure_filename(encrypted_file.filename))
        encrypted_file.save(encrypted_path)
        
        message = stego_service.decrypt_audio(password, encrypted_path)
        
        return jsonify({'message': message})
    except Exception as e:
        logger.error(f"Audio decryption error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/download/<filename>', methods=['GET'])
def download_file(filename):
    try:
        file_path = os.path.join(TEMP_DIR, filename)
        if not os.path.exists(file_path):
            return jsonify({'error': 'File not found'}), 404
        
        return send_file(file_path, as_attachment=True, download_name=filename)
    except Exception as e:
        logger.error(f"Download error: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    try:
        app.run(debug=True, host='0.0.0.0', port=3001)
    except Exception as e:
        logger.error(f"Server startup error: {e}")
        raise