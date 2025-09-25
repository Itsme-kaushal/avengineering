import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="container">
        <h1>About AB Engineering</h1>
        <p>Leading innovators in food processing machinery since 1985</p>
      </div>
    </section>

    <!-- Company Overview -->
    <section class="company-overview section">
      <div class="container">
        <div class="overview-content">
          <div class="overview-text">
            <h2>Our Story</h2>
            <p>For over three decades, AB Engineering has been at the forefront of food processing technology, designing and manufacturing high-quality machinery that helps businesses optimize their production processes.</p>
            <p>Founded in 1985 by a team of mechanical engineers with a passion for innovation, we have grown from a small workshop to a leading manufacturer of food processing equipment, serving clients across multiple industries.</p>
            <p>Our commitment to quality, innovation, and customer satisfaction has made us a trusted partner for businesses ranging from small food producers to large industrial operations.</p>
          </div>
          <div class="overview-stats">
            <div class="stat-item">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div class="stat-item">
              <h3>35+</h3>
              <p>Years of Experience</p>
            </div>
            <div class="stat-item">
              <h3>200+</h3>
              <p>Happy Clients</p>
            </div>
            <div class="stat-item">
              <h3>24/7</h3>
              <p>Support Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="mission-vision section bg-light">
      <div class="container">
        <div class="mv-grid">
          <div class="mv-item">
            <div class="mv-icon">
              <i class="fas fa-bullseye"></i>
            </div>
            <h3>Our Mission</h3>
            <p>To provide innovative, reliable, and efficient food processing solutions that help our clients optimize their operations, reduce costs, and maintain the highest quality standards.</p>
          </div>
          <div class="mv-item">
            <div class="mv-icon">
              <i class="fas fa-eye"></i>
            </div>
            <h3>Our Vision</h3>
            <p>To be the global leader in food processing machinery innovation, setting new standards for quality, efficiency, and sustainability in the industry.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="values section">
      <div class="container">
        <h2 class="section-title">Our Core Values</h2>
        <div class="values-grid">
          <div class="value-card">
            <i class="fas fa-award"></i>
            <h4>Quality Excellence</h4>
            <p>We never compromise on quality, ensuring every product meets the highest industry standards.</p>
          </div>
          <div class="value-card">
            <i class="fas fa-lightbulb"></i>
            <h4>Innovation</h4>
            <p>Continuous research and development to bring cutting-edge solutions to our clients.</p>
          </div>
          <div class="value-card">
            <i class="fas fa-handshake"></i>
            <h4>Customer Focus</h4>
            <p>Building long-term relationships through exceptional service and support.</p>
          </div>
          <div class="value-card">
            <i class="fas fa-leaf"></i>
            <h4>Sustainability</h4>
            <p>Committed to environmentally responsible manufacturing and energy-efficient designs.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {}