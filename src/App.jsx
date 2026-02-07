import React from 'react';
import './App.css';
import corzina from "./assets/corzina.svg"
import profil from "./assets/profil.svg"
import ttt from "./assets/ttt.svg"
import gorox from "./assets/gorox.png"
import cactuz from "./assets/cactuz.png"
import natural from "./assets/natural.png"
import plant from "./assets/plant.png"
import plants from "./assets/plants.png"
import paren from "./assets/paren.svg"
import dev from "./assets/dev.svg"
import gul from "./assets/gul.svg"
import caropca from "./assets/caropca.svg"
import televon from "./assets/televon.svg"
import lupa from "./assets/lupa.svg"
import fec from "./assets/fec.svg"
import ins from "./assets/ins.svg"
import tiw from "./assets/tiw.svg"


function App() {
  return (
    <div className="container">
      {/* Навигация */}
      <nav className="navbar">
        <div className="logo">GREENMIND</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#contacts">Contacts</a></li>
        </ul>
        <div className="nav-icons">
          <span><img src={corzina} alt="" /></span>
          <span><img src={profil} alt="" /></span>
          <span><img src={ttt} alt="" /></span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Buy your <br /> dream plants</h1>
          <div className="stats">
            <div><strong>50+</strong><p>Plant Species</p></div>
            <div className="divider"></div>
            <div><strong>100+</strong><p>Customers</p></div>
          </div>
          <div className="search-bar">
            <input type="text" placeholder="What are you looking for?" />
            <button className="search-btn"><img src={lupa} alt="" /></button>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="plant-hero-card">
            <img src="https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=500" alt="Hero Plant" />

          </div>
        </div>
      </header>

      <section className="best-selling">
        <div className="section-header">
          <h2>Best Selling <br /> Plants</h2>
          <p>Easiest way to healthy life by buying your favorite plants</p>
          <button className="see-more">See more →</button>
        </div>

        <div className="product-grid">
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=400" alt="Natural Plant" />
            <h3>Natural Plants</h3>
            <p>₱ 1,400.00</p>
          </div>
          <div className="product-card">
            <img src={gorox} alt="Artificial Plant" />
            <h3>Artificial Plants</h3>
            <p>₱ 900.00</p>
          </div>
          <div className="product-card">
            <img src={cactuz} alt="Artificial Plant" />
            <h3>Artificial Plants</h3>
            <p>₱ 3,500.00</p>
          </div>
        </div>
      </section>

      <section className="about-us">
        <h2>About us</h2>
        <p className="subtitle">Order now and appreciate the beauty of nature</p>
        <div className="features">
          <div className="feature">
            <div className="icon"><img width={25} src={gul} alt="" /></div>
            <h4>Large Assortment</h4>
            <p>We offer many different types of products with fewer variations in each category.</p>
          </div>
          <div className="feature">
            <div className="icon"><img width={20} src={caropca} alt="" /></div>
            <h4>Fast & Free Shipping</h4>
            <p>4-day or less delivery time, free shipping and an expedited delivery option.</p>
          </div>
          <div className="feature">
            <div className="icon"><img width={20} src={televon} alt="" /></div>
            <h4>24/7 Support</h4>
            <p>Answers to any business related inquiry 24/7 and in real-time.</p>
          </div>
        </div>
      </section>

      <div className="main-container">
        <section className="categories-area">
          <div className="area-title">
            <h2>Categories</h2>
            <p>Find what you are looking for</p>
          </div>
          <div className="categories-visual">
            <div className="green-background-bar"></div>
            <div className="categories-items">
              <div className="cat-item">
                <img   src={natural} alt="Natural" />
          
              </div>
              <div className="cat-item centered">
                <img src={plant} alt="Artificial" />
              </div>
              <div className="cat-item">
                <img src={plants} alt="Artificial" />
                <h4>Artificial Plants</h4>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-area">
          <h2 className="test-title">What customers say about <br /> GREENMIND?</h2>

          <div className="test-grid">
            <div className="test-card-item">
              <div className="user-header">

                <h3>Jane Cooper, <span className="title">CEO of Planty Inc.</span></h3>
                <p className="brand">GREENMIND</p>
              </div>
              <div className="quote-box">
                <span className="big-quote">“</span>
                <p>Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
                <div className="quote-footer">
                  <span className="name">   <img width={50} src={paren} alt="" />John Doe</span>
                  <span className="rate">★ 4.5</span>
                </div>
              </div>
            </div>
            <div className="test-card-item">
              <div className="user-header">
                <h3>Mark Johnson</h3>
                <p className="brand">Urban Gardener & Influencer</p>
              </div>
              <div className="quote-box">
                <span className="big-quote">“</span>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
                <div className="quote-footer">
                  <span className="name"> <img width={40} src={dev} alt="" />John Doe</span>
                  <span className="rate">★ 4.5</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="main-footer">
          <div className="footer-top">
            <div className="footer-brand">
              <h3>GREENMIND</h3>
              <p>We help you find <br /> your dream plant</p>
              <img width={35} src={fec} alt="" />.
              <img width={35} src={ins} alt="" />.
              <img width={35} src={tiw} alt="" />
            </div>
            <div className="footer-links">
              <div className="link-group">
                <h5>Information</h5>
                <span>About</span><span>Product</span><span>Blog</span>
              </div>
              <div className="link-group">
                <h5>Company</h5>
                <span>Community</span><span>Career</span>
              </div>
              <div className="link-group">
                <h5>Contact</h5>
                <span>Getting Started</span><span>Resources</span>
              </div>
            </div>
          </div>
          <p className="copy">2026 all Right Reserved Term of use GREENMIND</p>
        </footer>
      </div>

    </div>
  );
}

export default App;