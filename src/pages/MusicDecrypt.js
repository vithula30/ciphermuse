import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { apiService } from '../utils/api';


const MusicDecrypt = () => {
  const [files, setFiles] = useState({
    audioFile: null
  });
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [outputText, setOutputText] = useState('');

  const audioDropzone = useDropzone({
    accept: {
      'audio/*': ['.wav', '.mp3', '.m4a']
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFiles(prev => ({ ...prev, audioFile: acceptedFiles[0] }));
        toast.success('Audio file loaded');
      }
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!files.audioFile) {
      toast.error('Please select an audio file');
      return;
    }

    if (!password.trim()) {
      toast.error('Please enter the password');
      return;
    }

    setLoading(true);
    setOutputText('');
    setResult(null);

    try {
      // Backend decryption
      const decryptData = new FormData();
      decryptData.append('encryptedAudio', files.audioFile);
      decryptData.append('password', password);

      const result = await apiService.decryptAudio(decryptData);

      setResult({
        secretMessage: result.message
      });
      setOutputText(result.message);
      toast.success('Message decrypted successfully!');
    } catch (error) {
      console.error(error);
      setOutputText(`❌ Error: ${error.message}`);
      toast.error(error.message || 'Decryption failed');
    } finally {
      setLoading(false);
    }
  };

  const removeFile = (fileType) => {
    setFiles(prev => ({ ...prev, [fileType]: null }));
  };

  return (
    <motion.div
      className="music-decrypt page-container"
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
        <h1 className="page-title">Requiem</h1>
        <p className="page-subtitle">
          Music Decryption - Extract hidden messages from steganographic music files using your password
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
              <label className="form-label">Audio File</label>
              <div
                {...audioDropzone.getRootProps()}
                className={`dropzone ${audioDropzone.isDragActive ? 'active' : ''} ${files.audioFile ? 'has-file' : ''}`}
              >
                <input {...audioDropzone.getInputProps()} />
                {files.audioFile ? (
                  <div className="file-preview">
                    <div className="file-info">
                      <p className="file-name">{files.audioFile.name}</p>
                      <p className="file-size">{(files.audioFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile('audioFile');
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div className="dropzone-content">
                    <p>Drop your steganographic music file here</p>
                    <p className="dropzone-hint">or click to browse</p>
                    <small>Supports WAV, MP3, M4A files</small>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="Enter the password to decrypt"
                disabled={loading}
              />
              <small className="form-help">
                Enter the password used during encryption
              </small>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading || !files.audioFile}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Extracting Secret...
                </>
              ) : (
                'Decrypt Hidden Message'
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
              <label className="form-label">Decrypted Message</label>
              <div className="output-box">
                <textarea
                  className="output-textarea"
                  value={outputText}
                  readOnly
                  placeholder="Your secret message will appear here after decryption..."
                  rows={10}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Visual How It Works - Full Width Below */}
      <motion.div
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
              <img src={`${process.env.PUBLIC_URL}/assets/md1.png`} alt="Upload Steganographic Music" />
            </div>
            <h4 className="visual-title">Upload Steganographic Music</h4>
            <p className="visual-desc">Upload the steganographic music file containing hidden data</p>
          </div>

          <div className="visual-step">
            <div className="visual-image-enhanced">
              <div className="image-glow"></div>
              <img src={`${process.env.PUBLIC_URL}/assets/md2.png`} alt="Provide Key File" />
            </div>
            <h4 className="visual-title">Enter Password</h4>
            <p className="visual-desc">Enter the password used to encrypt the hidden message</p>
          </div>

          <div className="visual-step">
            <div className="visual-image-enhanced">
              <div className="image-glow"></div>
              <img src={`${process.env.PUBLIC_URL}/assets/md3.png`} alt="LSB Extraction" />
            </div>
            <h4 className="visual-title">LSB Extraction</h4>
            <p className="visual-desc">LSB steganography extracts the encrypted data from audio</p>
          </div>

          <div className="visual-step">
            <div className="visual-image-enhanced">
              <div className="image-glow"></div>
              <img src={`${process.env.PUBLIC_URL}/assets/md4.png`} alt="AES Decryption" />
            </div>
            <h4 className="visual-title">AES Decryption</h4>
            <p className="visual-desc">AES decryption reveals your original secret message</p>
          </div>
        </div>
      </motion.div>

      <style>{`
        .music-decrypt {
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

        .dropzone-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .dropzone-icon {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }

        .dropzone-hint {
          color: var(--primary-orange);
          font-weight: 500;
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
          min-height: 200px;
        }

        .output-textarea:focus {
          outline: none;
          border-color: var(--primary-orange);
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

        .security-note {
          border-top: 1px solid rgba(255, 107, 53, 0.3);
          padding-top: 1rem;
        }

        .security-note h4 {
          color: var(--primary-orange);
          margin-bottom: 1rem;
        }

        .security-note ul {
          list-style: none;
          padding: 0;
        }

        .security-note li {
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

        .secret-message {
          margin-bottom: 2rem;
        }

        .message-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .message-icon {
          font-size: 1.5rem;
        }

        .message-content {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid var(--green);
          border-radius: 8px;
          padding: 1.5rem;
          font-size: 1.1rem;
          line-height: 1.6;
          word-break: break-word;
        }

        .success-note {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid var(--green);
          border-radius: 8px;
        }

        .success-icon {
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
    </motion.div>
  );
};

export default MusicDecrypt;