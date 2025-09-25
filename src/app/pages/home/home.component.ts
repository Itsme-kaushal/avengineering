import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="container">
          <div class="hero-text">
            <h1>Leading Food Processing Machinery Solutions</h1>
            <p class="hero-subtitle">AB Engineering specializes in high-quality bucket mixers, conveyor belts, and comprehensive food processing equipment designed to enhance your production efficiency.</p>
            <div class="hero-buttons">
              <a routerLink="/products" class="btn btn-primary">View Products</a>
              <a routerLink="/contact" class="btn btn-outline">Get Quote</a>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-background">
        <div class="hero-overlay"></div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features section">
      <div class="container">
        <h2 class="section-title">Why Choose AB Engineering?</h2>
        <p class="section-subtitle">We deliver excellence in food processing machinery with innovative solutions tailored to your needs.</p>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-cogs"></i>
            </div>
            <h3>Quality Engineering</h3>
            <p>Precision-built machinery designed to meet the highest industry standards with robust construction and reliable performance.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-tools"></i>
            </div>
            <h3>Expert Support</h3>
            <p>Comprehensive technical support and maintenance services to ensure optimal performance of your equipment.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-shipping-fast"></i>
            </div>
            <h3>Fast Delivery</h3>
            <p>Efficient manufacturing and delivery processes to get your equipment installed and running quickly.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-shield-alt"></i>
            </div>
            <h3>Warranty Protection</h3>
            <p>Comprehensive warranty coverage and after-sales service to protect your investment.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Preview Section -->
    <section class="products-preview section">
      <div class="container">
        <h2 class="section-title">Our Featured Products</h2>
        <p class="section-subtitle">Discover our range of high-performance food processing equipment</p>
        
        <div class="products-grid">
          <div class="product-card">
            <div class="product-image">
              <i class="fas fa-blender"></i>
            </div>
            <div class="product-content">
              <h3>Bucket Mixers</h3>
              <p>Industrial-grade bucket mixers for efficient mixing of ingredients with variable speed control and safety features.</p>
              <ul>
                <li>Variable speed control</li>
                <li>Stainless steel construction</li>
                <li>Safety interlocks</li>
                <li>Easy maintenance</li>
              </ul>
              <a routerLink="/products" class="btn btn-outline">Learn More</a>
            </div>
          </div>
          
          <div class="product-card">
            <div class="product-image">
              <i class="fas fa-route"></i>
            </div>
            <div class="product-content">
              <h3>Conveyor Belts</h3>
              <p>Durable conveyor systems designed for food-grade applications with customizable configurations.</p>
              <ul>
                <li>Food-grade materials</li>
                <li>Customizable lengths</li>
                <li>Easy cleaning design</li>
                <li>Variable speeds</li>
              </ul>
              <a routerLink="/products" class="btn btn-outline">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section">
      <div class="container">
        <div class="cta-content">
          <h2>Ready to Enhance Your Food Processing Operations?</h2>
          <p>Contact us today for a consultation and custom quote tailored to your specific needs.</p>
          <div class="cta-buttons">
            <a routerLink="/contact" class="btn btn-primary">Get Started</a>
            <a routerLink="/services" class="btn btn-secondary">Our Services</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}