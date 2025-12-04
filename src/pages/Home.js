import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [fogOpacity, setFogOpacity] = useState(1);

  const halloweenBgStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/assets/halloween-home-bg.jpg)`
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Calculate opacity: starts at 1, fades to 0 as user scrolls down
      // Fog disappears completely after scrolling 1 viewport height
      const newOpacity = Math.max(0, 1 - (scrollPosition / windowHeight));
      setFogOpacity(newOpacity);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="home-premium">
      {/* Halloween Background Image Only */}
      <div className="halloween-bg" style={halloweenBgStyle}></div>
      
      {/* Fog Effect - Fades on Scroll */}
      <div className="fog-overlay" style={{ opacity: fogOpacity }}></div>

      {/* Hero Section */}
      <section className="hero-premium">
        <div className="hero-wrapper">
          <h1 className="hero-title-premium">
            <span className="title-gradient typing-line-1">Hide Secrets</span>
            <span className="title-gradient typing-line-2">in Plain Sight</span>
          </h1>

          <div className="hero-badge-premium">
            <span className="badge-indicator" />
            <span>Secure</span>
            <span className="badge-indicator" />
            <span>Encrypted</span>
            <span className="badge-indicator" />
            <span>Hidden</span>
          </div>

          <p className="hero-description-premium">
            Advanced steganography platform combining military-grade encryption 
            with AI-generated content. Secure, undetectable, and professional.
          </p>

          <div className="hero-buttons-premium">
            <Link to="/music-encrypt" className="btn-premium btn-primary-premium">
              <span>Start Encrypting</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          <div className="hero-metrics">
            <div className="metric-item">
              <div className="metric-value">AES-256</div>
              <div className="metric-label">Encryption</div>
            </div>
            <div className="metric-divider" />
            <div className="metric-item">
              <div className="metric-value">LSB Matching</div>
              <div className="metric-label">Steganography</div>
            </div>
            <div className="metric-divider" />
            <div className="metric-item">
              <div className="metric-value">AI Generated</div>
              <div className="metric-label">Content</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-premium">
        <div className="features-wrapper">
          <div className="section-header-premium">
            <h2 className="section-title-premium">Powerful Capabilities</h2>
            <p className="section-desc-premium">Everything you need for secure steganography</p>
          </div>

          <div className="features-grid-premium">
            <Link to="/music-encrypt" className="feature-card-premium">
              <div className="feature-glow-premium" />
              <div className="feature-number-premium">01</div>
              <h3 className="feature-title-premium">Grimoire</h3>
              <p className="feature-subtitle-premium">Music Encryption</p>
              <p className="feature-desc-premium">
                Hide secret messages in AI-generated music using LSB steganography with AES-GCM encryption
              </p>
              <div className="feature-link-premium">
                <span>Explore</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>

            <Link to="/music-decrypt" className="feature-card-premium">
              <div className="feature-glow-premium" />
              <div className="feature-number-premium">02</div>
              <h3 className="feature-title-premium">Requiem</h3>
              <p className="feature-subtitle-premium">Music Decryption</p>
              <p className="feature-desc-premium">
                Extract hidden messages from encrypted audio files using password-based decryption
              </p>
              <div className="feature-link-premium">
                <span>Explore</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>

            <Link to="/image-encrypt" className="feature-card-premium">
              <div className="feature-glow-premium" />
              <div className="feature-number-premium">03</div>
              <h3 className="feature-title-premium">Moonveil</h3>
              <p className="feature-subtitle-premium">Image Encryption</p>
              <p className="feature-desc-premium">
                Embed secrets in AI-generated images using LSB matching steganography
              </p>
              <div className="feature-link-premium">
                <span>Explore</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>

            <Link to="/image-decrypt" className="feature-card-premium">
              <div className="feature-glow-premium" />
              <div className="feature-number-premium">04</div>
              <h3 className="feature-title-premium">Spectral</h3>
              <p className="feature-subtitle-premium">Image Decryption</p>
              <p className="feature-desc-premium">
                Reveal hidden messages from encrypted images using password-based decryption
              </p>
              <div className="feature-link-premium">
                <span>Explore</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="technology-premium">
        <div className="technology-wrapper">
          <div className="tech-card-premium">
            <div className="tech-icon-premium">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 16L14 18L20 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="tech-title-premium">AES-256 Encryption</h3>
            <p className="tech-desc-premium">Military-grade security for your secrets</p>
          </div>

          <div className="tech-card-premium">
            <div className="tech-icon-premium">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2"/>
                <path d="M16 8V16L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3 className="tech-title-premium">LSB Matching</h3>
            <p className="tech-desc-premium">Advanced LSB steganography with PRNG positioning</p>
          </div>

          <div className="tech-card-premium">
            <div className="tech-icon-premium">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 4L4 10L16 16L28 10L16 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M4 22L16 28L28 22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M4 16L16 22L28 16" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="tech-title-premium">AI Generation</h3>
            <p className="tech-desc-premium">Unique content for every encryption</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-premium">
        <div className="cta-wrapper-premium">
          <div className="cta-glow-premium" />
          <h2 className="cta-title-premium">Ready to Secure Your Secrets?</h2>
          <p className="cta-desc-premium">Start encrypting your messages in AI-generated content today</p>
          <Link to="/music-encrypt" className="btn-premium btn-primary-premium btn-large-premium">
            <span>Get Started Now</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
