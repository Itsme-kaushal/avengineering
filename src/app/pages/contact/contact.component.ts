import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-header">
      <div class="container">
        <h1>Contact Us</h1>
        <p>Get in touch for quotes, support, or any inquiries</p>
      </div>
    </section>

    <section class="contact section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <h3>Get in Touch</h3>
            <div class="contact-item">
              <i class="fas fa-map-marker-alt"></i>
              <div>
                <h4>Address</h4>
                <p>123 Industrial Area<br>Food Processing Zone<br>City, State 12345</p>
              </div>
            </div>
            <div class="contact-item">
              <i class="fas fa-phone"></i>
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div class="contact-item">
              <i class="fas fa-envelope"></i>
              <div>
                <h4>Email</h4>
                <p>info&#64;abengineering.com</p>
              </div>
            </div>
          </div>

          <div class="contact-form">
            <h3>Send us a Message</h3>
            <form (ngSubmit)="onSubmit()">
              <div class="form-group">
                <input type="text" [(ngModel)]="formData.name" name="name" placeholder="Your Name" required>
              </div>
              <div class="form-group">
                <input type="email" [(ngModel)]="formData.email" name="email" placeholder="Your Email" required>
              </div>
              <div class="form-group">
                <input type="text" [(ngModel)]="formData.subject" name="subject" placeholder="Subject" required>
              </div>
              <div class="form-group">
                <textarea [(ngModel)]="formData.message" name="message" placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit() {
    console.log('Form submitted:', this.formData);
    // Here you would typically send the form data to a server
    alert('Thank you for your message! We will get back to you soon.');
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}