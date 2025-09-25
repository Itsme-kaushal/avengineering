import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-header">
      <div class="container">
        <h1>Our Services</h1>
        <p>Comprehensive food processing solutions and support services</p>
      </div>
    </section>

    <section class="services section">
      <div class="container">
        <div class="services-grid">
          <div class="service-card" *ngFor="let service of services">
            <div class="service-icon">
              <i [class]="service.icon"></i>
            </div>
            <h3>{{ service.name }}</h3>
            <p>{{ service.description }}</p>
            <ul>
              <li *ngFor="let feature of service.features">{{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services = [
    {
      name: 'Custom Equipment Design',
      icon: 'fas fa-drafting-compass',
      description: 'Tailored machinery solutions designed to meet your specific production requirements.',
      features: ['3D CAD Design', 'Prototyping', 'Testing & Validation', 'Installation Support']
    },
    {
      name: 'Maintenance & Support',
      icon: 'fas fa-tools',
      description: '24/7 technical support and preventive maintenance programs.',
      features: ['Scheduled Maintenance', 'Emergency Repairs', 'Spare Parts Supply', 'Remote Diagnostics']
    },
    {
      name: 'Training Programs',
      icon: 'fas fa-graduation-cap',
      description: 'Comprehensive operator training and certification programs.',
      features: ['Equipment Operation', 'Safety Protocols', 'Maintenance Training', 'Certification']
    },
    {
      name: 'Consultation',
      icon: 'fas fa-clipboard-list',
      description: 'Expert consultation for production line optimization and equipment selection.',
      features: ['Process Analysis', 'Equipment Selection', 'Layout Design', 'Efficiency Optimization']
    }
  ];
}