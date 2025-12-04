import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { apiService } from '../utils/api';

const Gallery = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all'); // all, music, image
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    loadGalleryItems();
  }, [navigate]);

  const loadGalleryItems = () => {
    try {
      // Load from localStorage with user-specific key
      const username = localStorage.getItem('username') || 'user';
      const stored = localStorage.getItem(`ciphermuseGallery_${username}`);
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveGalleryItems = (newItems) => {
    const username = localStorage.getItem('username') || 'user';
    localStorage.setItem(`ciphermuseGallery_${username}`, JSON.stringify(newItems));
  };

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  const deleteItem = (id) => {
    const updated = items.filter(item => item.id !== id);
    setItems(updated);
    saveGalleryItems(updated);
    toast.success('Item deleted from gallery');
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all gallery items?')) {
      setItems([]);
      const username = localStorage.getItem('username') || 'user';
      localStorage.removeItem(`ciphermuseGallery_${username}`);
      toast.success('Gallery cleared');
    }
  };

  const downloadItem = async (item) => {
    try {
      if (item.downloadUrl) {
        // Use stored blob URL
        const a = document.createElement('a');
        a.href = item.downloadUrl;
        a.download = item.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        toast.success(`Downloaded ${item.filename}`);
      } else if (item.filename) {
        // Try to download from server
        const blob = await apiService.downloadFile(item.filename);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = item.filename;
        document.body.appendChild(a);
        a.click();
        URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success(`Downloaded ${item.filename}`);
      }
    } catch (error) {
      toast.error('Download failed - file may no longer be available');
    }
  };

  const previewItem = (item) => {
    if (item.type === 'image' && item.previewUrl) {
      // Open image in new tab
      window.open(item.previewUrl, '_blank');
    } else if (item.type === 'music' && item.downloadUrl) {
      // Create audio element for preview
      const audio = new Audio(item.downloadUrl);
      audio.play().catch(() => toast.error('Could not play audio'));
    }
  };

  if (loading) {
    return (
      <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <motion.div 
      className="gallery page-container"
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
        <div className="pumpkin-float pumpkin-1">
          <svg viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="55" rx="32" ry="28" fill="rgba(255, 107, 53, 0.12)" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5"/>
            <ellipse cx="50" cy="55" rx="25" ry="28" fill="none" stroke="rgba(255, 107, 53, 0.18)" strokeWidth="0.8"/>
            <path d="M45 22C45 22 50 18 55 22" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5" strokeLinecap="round"/>
            <polygon points="38,45 43,50 38,55" fill="rgba(255, 107, 53, 0.3)"/>
            <polygon points="62,45 57,50 62,55" fill="rgba(255, 107, 53, 0.3)"/>
            <path d="M35 65C35 65 50 70 65 65" stroke="rgba(255, 107, 53, 0.3)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        
        <div className="pumpkin-float pumpkin-2">
          <svg viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="55" rx="32" ry="28" fill="rgba(255, 107, 53, 0.12)" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5"/>
            <ellipse cx="50" cy="55" rx="25" ry="28" fill="none" stroke="rgba(255, 107, 53, 0.18)" strokeWidth="0.8"/>
            <path d="M45 22C45 22 50 18 55 22" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5" strokeLinecap="round"/>
            <polygon points="38,45 43,50 38,55" fill="rgba(255, 107, 53, 0.3)"/>
            <polygon points="62,45 57,50 62,55" fill="rgba(255, 107, 53, 0.3)"/>
            <path d="M35 65C35 65 50 70 65 65" stroke="rgba(255, 107, 53, 0.3)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="halloween-moon">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="35" fill="rgba(255, 107, 53, 0.15)" stroke="rgba(255, 107, 53, 0.3)" strokeWidth="2"/>
            <circle cx="45" cy="40" r="4" fill="rgba(255, 107, 53, 0.2)"/>
            <circle cx="55" cy="52" r="5" fill="rgba(255, 107, 53, 0.2)"/>
          </svg>
        </div>

        <div className="gradient-blob blob-1" />
        <div className="gradient-blob blob-2" />
        <div className="fog-layer" />
      </div>

      <div className="page-header">
        <h1 className="page-title">Your Encrypted Gallery</h1>
        <p className="page-subtitle">
          View and manage all your encrypted music and images
        </p>
      </div>

      <motion.div 
        className="gallery-controls card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="filter-buttons">
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
          >
            All ({items.length})
          </button>
          <button 
            className={`btn ${filter === 'music' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('music')}
          >
            Music ({items.filter(i => i.type === 'music').length})
          </button>
          <button 
            className={`btn ${filter === 'image' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('image')}
          >
            Images ({items.filter(i => i.type === 'image').length})
          </button>
        </div>
        {items.length > 0 && (
          <button className="btn btn-secondary" onClick={clearAll}>
            Clear All
          </button>
        )}
      </motion.div>

      {filteredItems.length === 0 ? (
        <motion.div 
          className="empty-state card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3>No items in gallery</h3>
          <p>Start encrypting music or images to see them here</p>
        </motion.div>
      ) : (
        <motion.div 
          className="gallery-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {filteredItems.map((item, index) => (
            <motion.div 
              key={item.id}
              className="gallery-item card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="item-header">
                <div className="item-type">{item.type}</div>
                <div className="item-size">{item.size || 'N/A'}</div>
              </div>
              {item.type === 'image' && item.previewUrl && (
                <div className="item-preview" onClick={() => previewItem(item)}>
                  <img src={item.previewUrl} alt={item.name} />
                </div>
              )}
              {item.type === 'music' && (
                <div className="item-preview music-preview" onClick={() => previewItem(item)}>
                  <div className="music-icon">🎵</div>
                  <p>Click to preview</p>
                </div>
              )}
              <h4>{item.name}</h4>
              <p className="item-date">{new Date(item.date).toLocaleDateString()}</p>
              <p className="item-message-length">Message: {item.messageLength} chars</p>
              <div className="item-actions">
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => downloadItem(item)}
                >
                  Download
                </button>
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => deleteItem(item.id)}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      <style>{`
        .gallery {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .page-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, var(--primary-orange), #ff8c42);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .page-subtitle {
          font-size: 1.1rem;
          color: var(--light-gray);
        }

        .gallery-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding: 1.5rem;
        }

        .filter-buttons {
          display: flex;
          gap: 1rem;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .gallery-item {
          padding: 1.5rem;
          border-radius: 12px;
          background: rgba(30, 30, 30, 0.8);
          border: 1px solid rgba(255, 107, 53, 0.2);
          transition: all 0.3s ease;
        }

        .gallery-item:hover {
          border-color: var(--primary-orange);
          transform: translateY(-2px);
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .item-type {
          background: var(--primary-orange);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .item-size {
          color: var(--light-gray);
          font-size: 0.9rem;
        }

        .item-preview {
          margin-bottom: 1rem;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .item-preview:hover {
          transform: scale(1.02);
        }

        .item-preview img {
          width: 100%;
          height: 150px;
          object-fit: cover;
        }

        .music-preview {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 150px;
          background: rgba(255, 107, 53, 0.1);
          border: 2px dashed rgba(255, 107, 53, 0.3);
        }

        .music-icon {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }

        .gallery-item h4 {
          color: var(--primary-orange);
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }

        .item-date {
          color: var(--light-gray);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .item-message-length {
          color: var(--light-gray);
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .item-actions {
          display: flex;
          gap: 0.5rem;
        }

        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: var(--light-gray);
        }

        .empty-state h3 {
          color: var(--primary-orange);
          margin-bottom: 1rem;
        }

        @media (max-width: 768px) {
          .gallery {
            padding: 1rem;
          }

          .gallery-controls {
            flex-direction: column;
            gap: 1rem;
          }

          .filter-buttons {
            flex-wrap: wrap;
            justify-content: center;
          }

          .gallery-grid {
            grid-template-columns: 1fr;
          }

          .page-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Gallery;
