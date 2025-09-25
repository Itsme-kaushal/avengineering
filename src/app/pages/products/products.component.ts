import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="container">
        <h1>Our Products</h1>
        <p>Discover our comprehensive range of food processing machinery designed for efficiency and reliability</p>
      </div>
    </section>

    <!-- Products Section -->
    <section class="products section">
      <div class="container">
        
        <!-- Product Categories -->
        <div class="product-categories">
          <div class="category-filters">
            <button class="filter-btn active" (click)="filterProducts('all')">All Products</button>
            <button class="filter-btn" (click)="filterProducts('mixers')">Bucket Mixers</button>
            <button class="filter-btn" (click)="filterProducts('conveyors')">Conveyor Belts</button>
            <button class="filter-btn" (click)="filterProducts('processing')">Processing Equipment</button>
          </div>
        </div>

        <!-- Products Grid -->
        <div class="products-grid">
          <div class="product-item" *ngFor="let product of filteredProducts" [attr.data-category]="product.category">
            <div class="product-card">
              <div class="product-image">
                <i [class]="product.icon"></i>
                <div class="product-badge" *ngIf="product.featured">Featured</div>
              </div>
              <div class="product-content">
                <h3>{{ product.name }}</h3>
                <p class="product-description">{{ product.description }}</p>
                
                <div class="product-features">
                  <h4>Key Features:</h4>
                  <ul>
                    <li *ngFor="let feature of product.features">{{ feature }}</li>
                  </ul>
                </div>
                
                <div class="product-specs">
                  <h4>Specifications:</h4>
                  <div class="specs-grid">
                    <div class="spec-item" *ngFor="let spec of product.specifications">
                      <span class="spec-label">{{ spec.label }}:</span>
                      <span class="spec-value">{{ spec.value }}</span>
                    </div>
                  </div>
                </div>
                
                <div class="product-actions">
                  <button class="btn btn-primary">Request Quote</button>
                  <button class="btn btn-outline">View Details</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section">
      <div class="container">
        <div class="cta-content">
          <h2>Need Custom Solutions?</h2>
          <p>We design and manufacture custom food processing equipment tailored to your specific requirements.</p>
          <button class="btn btn-primary">Contact Our Engineers</button>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {
  activeFilter = 'all';
  
  products = [
    {
      id: 1,
      name: 'Industrial Bucket Mixer - BM-500',
      category: 'mixers',
      description: 'Heavy-duty bucket mixer designed for large-scale food processing operations with variable speed control.',
      icon: 'fas fa-blender',
      featured: true,
      features: [
        'Variable speed control (10-150 RPM)',
        'Stainless steel 304 construction',
        'Safety interlocks and emergency stop',
        'Easy-clean design with removable components',
        'Digital timer and speed display'
      ],
      specifications: [
        { label: 'Capacity', value: '500L' },
        { label: 'Power', value: '15 kW' },
        { label: 'Speed Range', value: '10-150 RPM' },
        { label: 'Material', value: 'SS 304' }
      ]
    },
    {
      id: 2,
      name: 'Food Grade Conveyor Belt - CB-1000',
      category: 'conveyors',
      description: 'Sanitary conveyor system with food-grade belting and variable speed control for efficient material handling.',
      icon: 'fas fa-route',
      featured: true,
      features: [
        'Food-grade PU belt material',
        'Variable speed drive system',
        'Hygienic design for easy cleaning',
        'Adjustable height and angle',
        'Emergency stop buttons'
      ],
      specifications: [
        { label: 'Belt Width', value: '1000mm' },
        { label: 'Length', value: 'Customizable' },
        { label: 'Speed', value: '0.5-5 m/min' },
        { label: 'Load Capacity', value: '500 kg/m' }
      ]
    },
    {
      id: 3,
      name: 'Compact Bucket Mixer - BM-200',
      category: 'mixers',
      description: 'Smaller capacity mixer perfect for medium-scale operations and ingredient preparation.',
      icon: 'fas fa-blender',
      featured: false,
      features: [
        'Compact footprint design',
        'Manual lift mechanism',
        'Removable mixing bowl',
        'Simple controls',
        'Cost-effective solution'
      ],
      specifications: [
        { label: 'Capacity', value: '200L' },
        { label: 'Power', value: '7.5 kW' },
        { label: 'Speed Range', value: '20-120 RPM' },
        { label: 'Material', value: 'SS 304' }
      ]
    },
    {
      id: 4,
      name: 'Modular Conveyor System - MCS-2000',
      category: 'conveyors',
      description: 'Flexible modular conveyor system that can be configured for various production line layouts.',
      icon: 'fas fa-project-diagram',
      featured: false,
      features: [
        'Modular design for flexibility',
        'Multiple belt options available',
        'Integration with existing systems',
        'Easy reconfiguration',
        'Remote monitoring capabilities'
      ],
      specifications: [
        { label: 'Belt Width', value: '400-2000mm' },
        { label: 'Modules', value: '1-20 sections' },
        { label: 'Speed', value: '0.1-10 m/min' },
        { label: 'Control', value: 'PLC Based' }
      ]
    },
    {
      id: 5,
      name: 'Food Processing Workstation - FPW-300',
      category: 'processing',
      description: 'Complete processing workstation with integrated mixing, heating, and packaging capabilities.',
      icon: 'fas fa-industry',
      featured: true,
      features: [
        'Integrated processing functions',
        'Temperature control system',
        'Automated recipe management',
        'Quality monitoring sensors',
        'Data logging capabilities'
      ],
      specifications: [
        { label: 'Capacity', value: '300L/batch' },
        { label: 'Temperature', value: '5-95°C' },
        { label: 'Control', value: 'HMI Touch Panel' },
        { label: 'Power', value: '25 kW' }
      ]
    },
    {
      id: 6,
      name: 'Pneumatic Conveying System - PCS-1500',
      category: 'conveyors',
      description: 'Pneumatic conveying system for powder and granular materials with dust collection.',
      icon: 'fas fa-wind',
      featured: false,
      features: [
        'Dust-free material transfer',
        'Flexible routing options',
        'Integrated dust collection',
        'Multiple pickup points',
        'Automated controls'
      ],
      specifications: [
        { label: 'Capacity', value: '1500 kg/hr' },
        { label: 'Distance', value: 'Up to 100m' },
        { label: 'Material', value: 'SS 316L' },
        { label: 'Pressure', value: '0.5-2 bar' }
      ]
    }
  ];
  
  filteredProducts = [...this.products];
  
  filterProducts(category: string) {
    this.activeFilter = category;
    
    if (category === 'all') {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(product => product.category === category);
    }
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[onclick="filterProducts('${category}')"]`)?.classList.add('active');
  }
}