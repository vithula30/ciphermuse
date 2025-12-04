import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import toast from 'react-hot-toast';
import { apiService } from '../utils/api';

const ImageEncrypt = () => {
  const [formData, setFormData] = useState({
    text: '',
    imageStyle: '',
    customPrompt: '',
    outputName: '',
    password: ''
  });

  const [imageStyles, setImageStyles] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState('');
  const [result, setResult] = useState(null);
  const [outputText, setOutputText] = useState('');

  useEffect(() => {
    loadStyles();
  }, []);

  const loadStyles = async () => {
    try {
      const styles = await apiService.getStyles();
      setImageStyles(styles.imageStyles);
    } catch (error) {
      console.error('Failed to load image styles:', error);
      // Don't show error toast, just use empty styles
      setImageStyles({});
    }
  };



  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.text.trim()) {
      toast.error('Please enter text to hide');
      return;
    }

    if (!formData.imageStyle && !formData.customPrompt) {
      toast.error('Please choose a style or enter a custom prompt');
      return;
    }

    if (!formData.password.trim()) {
      toast.error('Please enter a password for encryption');
      return;
    }

    setLoading(true);
    setOutputText('');

    try {
      // Prepare form data for backend encryption
      setLoadingStatus('Encrypting and embedding secret message...');
      const encryptData = new FormData();
      encryptData.append('message', formData.text);
      encryptData.append('password', formData.password);

      // Add generation parameters
      if (formData.imageStyle) {
        encryptData.append('imageStyle', formData.imageStyle);
      }
      if (formData.customPrompt) {
        encryptData.append('customPrompt', formData.customPrompt);
      }

      // Call backend encryption API
      const result = await apiService.encryptImage(encryptData);

      // Download the encrypted image
      const encryptedBlob = await apiService.downloadFile(result.encryptedImage);
      const url = URL.createObjectURL(encryptedBlob);
      const filename = formData.outputName || result.encryptedImage;

      setResult({
        imageUrl: url,
        filename: filename,
        bitsEmbedded: 'N/A',
        secretSize: formData.text.length
      });

      // Save to gallery
      saveToGallery({
        id: Date.now().toString(),
        type: 'image',
        name: filename,
        filename: filename,
        downloadUrl: url,
        previewUrl: url,
        messageLength: formData.text.length,
        date: new Date().toISOString(),
        size: `${(encryptedBlob.size / 1024 / 1024).toFixed(2)} MB`
      });

      setOutputText(`✅ Success! Your secret message has been hidden in the image.\n\n` +
        `📊 Stats:\n` +
        `- Message length: ${formData.text.length} characters\n` +
        `- Password protected: Yes\n\n` +
        `⚠️ Important: Keep your password safe! You'll need it to extract the message.`);

      toast.success('Image steganography completed successfully!');
    } catch (error) {
      console.error('Encryption error:', error);
      setOutputText(`❌ Error: ${error.message}`);
      toast.error(error.message || 'Image encryption failed');
    } finally {
      setLoading(false);
      setLoadingStatus('');
    }
  };

  const saveToGallery = (item) => {
    try {
      const username = localStorage.getItem('username') || 'user';
      const galleryKey = `ciphermuseGallery_${username}`;
      const existing = JSON.parse(localStorage.getItem(galleryKey) || '[]');
      const updated = [item, ...existing];
      localStorage.setItem(galleryKey, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save to gallery:', error);
    }
  };

  const downloadEncryptedImage = () => {
    if (!result) return;

    try {
      const a = document.createElement('a');
      a.href = result.imageUrl;
      a.download = result.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast.success(`Downloaded ${result.filename}`);
    } catch (error) {
      toast.error('Download failed');
    }
  };



  return (
    <motion.div
      className="image-encrypt page-container"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={{
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {/* Halloween Background */}
      <div className="halloween-bg">
        {/* Floating Pumpkins */}
        <div className="pumpkin-float pumpkin-1">
          <svg viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="55" rx="32" ry="28" fill="rgba(255, 140, 80, 0.25)" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" />
            <ellipse cx="50" cy="55" rx="25" ry="28" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1.2" />
            <path d="M45 22C45 22 50 18 55 22" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="2" strokeLinecap="round" />
            <polygon points="38,45 43,50 38,55" fill="rgba(255, 160, 100, 0.6)" />
            <polygon points="62,45 57,50 62,55" fill="rgba(255, 160, 100, 0.6)" />
            <path d="M35 65C35 65 50 70 65 65" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="pumpkin-float pumpkin-2">
          <svg viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="55" rx="32" ry="28" fill="rgba(255, 140, 80, 0.25)" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" />
            <ellipse cx="50" cy="55" rx="25" ry="28" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1.2" />
            <path d="M45 22C45 22 50 18 55 22" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="2" strokeLinecap="round" />
            <polygon points="38,45 43,50 38,55" fill="rgba(255, 160, 100, 0.6)" />
            <polygon points="62,45 57,50 62,55" fill="rgba(255, 160, 100, 0.6)" />
            <path d="M35 65C35 65 50 70 65 65" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* Halloween Moon */}
        <div className="halloween-moon">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="35" fill="rgba(255, 160, 100, 0.3)" stroke="rgba(255, 255, 255, 0.9)" strokeWidth="3" />
            <circle cx="45" cy="40" r="4" fill="rgba(255, 180, 120, 0.5)" />
            <circle cx="55" cy="52" r="5" fill="rgba(255, 180, 120, 0.5)" />
          </svg>
        </div>

        <div className="gradient-blob blob-1" />
        <div className="gradient-blob blob-2" />
        <div className="fog-layer" />
      </div>

      <div className="page-header">
        <h1 className="page-title">Moonveil</h1>
        <p className="page-subtitle">
          Image Encryption - Conceal your secret messages in spooky Halloween images using LSB matching steganography
        </p>
      </div>

      <div className="content-grid">
        <motion.div
          className="form-section card"
          initial={{ opacity: 0, x: -40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            delay: 0.15,
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Secret Message</label>
              <textarea
                name="text"
                value={formData.text}
                onChange={handleInputChange}
                className="form-input form-textarea"
                placeholder="Enter your secret message here..."
                rows={4}
                disabled={loading}
              />
            </div>



            <div className="form-group">
              <label className="form-label">Halloween Image Style</label>
              <select
                name="imageStyle"
                value={formData.imageStyle}
                onChange={handleInputChange}
                className="form-select"
                disabled={loading}
              >
                <option value="">Select a Halloween image style...</option>
                {Object.entries(imageStyles).map(([key, style]) => (
                  <option key={key} value={key}>
                    {style.name}
                  </option>
                ))}
              </select>

            </div>

            <div className="form-group">
              <label className="form-label">Custom Image Prompt (Optional)</label>
              <input
                type="text"
                name="customPrompt"
                value={formData.customPrompt}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Describe your custom Halloween image..."
                disabled={loading}
              />
              <small className="form-help">
                Leave empty to use the selected style above
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Encryption Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter a strong password"
                disabled={loading}
              />
              <small className="form-help">
                This password will be required to decrypt the hidden message
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Output Filename (Optional)</label>
              <input
                type="text"
                name="outputName"
                value={formData.outputName}
                onChange={handleInputChange}
                className="form-input"
                placeholder="my_secret_image.png"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  {loadingStatus || 'Generating Spooky Image...'}
                </>
              ) : (
                'Hide Message in Image'
              )}
            </button>
          </form>
        </motion.div>

        <motion.div
          className="info-section card"
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            delay: 0.3,
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <h3 className="section-heading">Output</h3>

          <div className="output-files-section">
            <div className="output-group">
              <label className="form-label">Status & Results</label>
              <div className="output-box">
                <textarea
                  className="output-textarea"
                  value={outputText}
                  readOnly
                  placeholder="Results will appear here after encryption..."
                  rows={8}
                />
              </div>
            </div>

            {result && (
              <div className="output-group">
                <label className="form-label">Encrypted Image</label>
                <div className="output-preview">
                  <img src={result.imageUrl} alt="Steganographic result" style={{ maxWidth: '100%', borderRadius: '8px' }} />
                </div>
                <button
                  className="btn btn-secondary w-full"
                  onClick={downloadEncryptedImage}
                  style={{ marginTop: '10px' }}
                >
                  Download Encrypted Image
                </button>
              </div>
            )}
          </div>

          {formData.imageStyle && imageStyles[formData.imageStyle] && (
            <div className="style-preview">
              <h4>Selected Style Preview</h4>
              <div className="style-card">
                <h5>{imageStyles[formData.imageStyle].name}</h5>
                <p>{imageStyles[formData.imageStyle].prompt}</p>
              </div>
            </div>
          )}
        </motion.div>
      </div >

      {/* Visual How It Works - Full Width Below */}
      < motion.div
        className="how-it-works-visual card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <h2 className="visual-main-heading">HOW IT WORKS</h2>
        <div className="visual-grid">
          <div className="visual-step">
            <div className="visual-image-enhanced">
              <div className="image-glow"></div>
              <img src={`${process.env.PUBLIC_URL}/assets/ie1.png`} alt="Prepare Message" />
            </div>
            <h4 className="visual-title">Prepare Message</h4>
            <p className="visual-desc">Your message is prepared for steganographic embedding</p>
          </div>

          <div className="visual-step">
            <div className="visual-image-enhanced">
              <div className="image-glow"></div>
              <img src={`${process.env.PUBLIC_URL}/assets/ie2.png`} alt="AI Image Generation" />
            </div>
            <h4 className="visual-title">AI Image Generation</h4>
            <p className="visual-desc">AI generates Halloween images or uses your uploaded image</p>
          </div>

          <div className="visual-step">
            <div className="visual-image-enhanced">
              <div className="image-glow"></div>
              <img src={`${process.env.PUBLIC_URL}/assets/ie3.png`} alt="Data Embedding" />
            </div>
            <h4 className="visual-title">Data Embedding</h4>
            <p className="visual-desc">LSB matching technique hides data in pseudo-random pixels</p>
          </div>

          <div className="visual-step">
            <div className="visual-image-enhanced">
              <div className="image-glow"></div>
              <img src={`${process.env.PUBLIC_URL}/assets/ie4.png`} alt="Generate Key" />
            </div>
            <h4 className="visual-title">Generate Key</h4>
            <p className="visual-desc">A secure key file is generated for message extraction</p>
          </div>
        </div>
      </motion.div >



      <style>{`
        .image-encrypt {
          max-width: 1000px;
          margin: 0 auto;
          padding: 2rem;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .page-header h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .page-subtitle {
          font-size: 1.1rem;
          color: var(--light-gray);
          max-width: 600px;
          margin: 0 auto;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .dropzone {
          border: 2px dashed rgba(255, 107, 53, 0.3);
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          background: rgba(255, 107, 53, 0.05);
        }

        .dropzone:hover,
        .dropzone.active {
          border-color: var(--primary-orange);
          background: rgba(255, 107, 53, 0.1);
        }

        .dropzone.has-file {
          border-color: var(--green);
          background: rgba(16, 185, 129, 0.1);
        }

        .output-box {
          border: 2px dashed rgba(255, 107, 53, 0.3);
          border-radius: 8px;
          padding: 1rem;
          background: rgba(255, 107, 53, 0.05);
        }

        .output-textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid rgba(255, 107, 53, 0.3);
          border-radius: 6px;
          background: rgba(20, 20, 20, 0.5);
          color: var(--text-color);
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
          resize: vertical;
          min-height: 150px;
        }

        .output-textarea:focus {
          outline: none;
          border-color: var(--primary-orange);
        }

        .output-preview {
          margin-top: 0.5rem;
          border-radius: 8px;
          overflow: hidden;
        }

        .dropzone-icon {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }

        .dropzone-hint {
          color: var(--primary-orange);
          font-weight: 500;
        }

        .file-preview {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(45, 45, 45, 0.5);
          border-radius: 8px;
        }

        .file-icon {
          font-size: 2rem;
        }

        .file-info {
          flex: 1;
          text-align: left;
        }

        .file-name {
          font-weight: 600;
          color: var(--primary-orange);
          margin-bottom: 0.25rem;
        }

        .file-size {
          color: var(--light-gray);
          font-size: 0.9rem;
        }

        .remove-btn {
          background: var(--red);
          color: white;
          border: none;
          border-radius: 50%;
          width: 30px;
          height: 30px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
        }

        .remove-btn:hover {
          background: #dc2626;
        }

        .form-help {
          color: var(--light-gray);
          font-size: 0.9rem;
          margin-top: 0.5rem;
          display: block;
        }

        .info-steps {
          margin-bottom: 2rem;
        }

        .info-step {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .step-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .style-preview {
          border-top: 1px solid rgba(255, 107, 53, 0.3);
          padding-top: 1rem;
          margin-bottom: 2rem;
        }

        .style-card {
          background: rgba(255, 107, 53, 0.1);
          padding: 1rem;
          border-radius: 8px;
          margin-top: 0.5rem;
        }

        .style-card h5 {
          color: var(--primary-orange);
          margin-bottom: 0.5rem;
        }

        .technique-info {
          border-top: 1px solid rgba(255, 107, 53, 0.3);
          padding-top: 1rem;
        }

        .technique-info h4 {
          color: var(--primary-orange);
          margin-bottom: 1rem;
        }

        .technique-info ul {
          list-style: none;
          padding: 0;
        }

        .technique-info li {
          padding: 0.25rem 0;
          color: var(--light-gray);
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .list-marker {
          color: var(--primary-orange);
          flex-shrink: 0;
        }

        .result-files {
          display: grid;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .file-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 107, 53, 0.1);
          border-radius: 8px;
        }

        .file-item .file-icon {
          font-size: 2rem;
        }

        .file-item .file-info {
          flex: 1;
        }

        .file-item .file-info h4 {
          color: var(--primary-orange);
          margin-bottom: 0.25rem;
        }

        .warning-box {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid var(--yellow);
          border-radius: 8px;
        }

        .warning-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .content-grid {
            grid-template-columns: 1fr;
          }
          
          .page-header h1 {
            font-size: 2rem;
          }
          
          .dropzone {
            padding: 1.5rem;
          }
        }
      `}</style>
    </motion.div >
  );
};

export default ImageEncrypt;