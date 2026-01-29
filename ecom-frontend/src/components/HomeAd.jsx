import React from 'react';// make sure this file exists

const HomeAd = () => {
  return (
        <div className="ad-hero">
        <div className="hero-overlay">
          <span className="badge">Featured</span>
          <h2>Pro Wireless Controller</h2>
          <p>
            Precision control, ultra-low latency, hall-effect sticks & 40+ hour battery.
          </p>
          <button className="ad-btn">Shop Now</button>
        </div>

        <div className="hero-images hero-bg" 
>
          <img
            src="./consolen.png"
            alt="Pro Controller Front"
            className="hero-img hero-img-main"
          />
    
        </div>
              

        {/* Other cards */}
        <div className="ad-card" style={{ background: 'linear-gradient(90deg, #7a2f78, #ff00aa)' }}>
          <h3>Gaming Headsets</h3>
          <p>Immersive 7.1 sound with noise-cancelling mic.</p>
          <img src="./headphone.png" alt="Headset" className="card-img" />
        </div>

        <div className="ad-card" style={{ background: 'linear-gradient(90deg, #664516, #fb922f)' }}>
          <h3>Mechanical Keyboards</h3>
          <p>Speed, durability, RGB & hot-swappable switches.</p>
          <img src="./cons.png" alt="Keyboard" className="card-img" />
        </div>

        <div className="ad-card" style={{ background: 'linear-gradient(90deg, #25315f, #2e4dd6)' }}>
          <h3>Gaming Mouse</h3>
          <p>High DPI sensor, lightweight & customizable.</p>
          <img src="./download.png" alt="Mouse" className="card-img" />
        </div>

        <div className="ad-card" style={{ background: 'linear-gradient(90deg, #433552, #8800ff)' }}>
          <h3>Gaming Consoles</h3>
          <p>Next-gen power with 4K/120fps & ray tracing.</p>
          <img src="./17pro.png" alt="Console" className="card-img" />
        </div>
      </div>
  );
};

export default HomeAd;