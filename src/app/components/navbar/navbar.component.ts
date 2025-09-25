import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="container">
        <div class="navbar-brand">
          <a routerLink="/" class="brand-link">
            <i class="fas fa-cogs"></i>
            <span>AB Engineering</span>
          </a>
        </div>
        
        <div class="navbar-toggle" (click)="toggleMobile()" [class.active]="isMobileOpen">
          <span></span>
          <span></span>
          <span></span>
        </div>
        
        <div class="navbar-menu" [class.active]="isMobileOpen">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
          <a routerLink="/about" routerLinkActive="active">About</a>
          <a routerLink="/products" routerLinkActive="active">Products</a>
          <a routerLink="/services" routerLinkActive="active">Services</a>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
        </div>
      </div>
    </nav>
  `,
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isMobileOpen = false;

  toggleMobile() {
    this.isMobileOpen = !this.isMobileOpen;
  }
}