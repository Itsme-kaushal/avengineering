# AB Engineering Portfolio

A modern Angular portfolio website for AB Engineering, showcasing food processing machinery and services including bucket mixers, conveyor belts, and comprehensive food processing solutions.

## Features

- **Modern Design**: Clean, professional layout with responsive design
- **Product Showcase**: Detailed product pages with specifications and features
- **Service Portfolio**: Comprehensive service offerings and capabilities
- **Contact Forms**: Easy-to-use contact forms for inquiries and quotes
- **Mobile Responsive**: Optimized for all device sizes
- **Fast Performance**: Built with Angular 18 for optimal performance

## Technology Stack

- **Frontend**: Angular 18 with TypeScript
- **Styling**: SCSS with modern CSS features
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Roboto)
- **Build Tool**: Angular CLI

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)
- Angular CLI (optional, for development)

### Installation

1. **Clone or download the project**
   ```bash
   cd Abengineering
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Angular CLI globally (optional)**
   ```bash
   npm install -g @angular/cli
   ```

### Development

1. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

2. **Open your browser**
   Navigate to `http://localhost:4200`

3. **Make changes**
   The app will automatically reload when you make changes to the source files.

### Build for Production

```bash
npm run build
# or
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── components/          # Reusable components
│   │   ├── navbar/         # Navigation component
│   │   └── footer/         # Footer component
│   ├── pages/              # Page components
│   │   ├── home/           # Home page
│   │   ├── about/          # About page
│   │   ├── products/       # Products page
│   │   ├── services/       # Services page
│   │   └── contact/        # Contact page
│   ├── app.component.*     # Root component
│   └── app.routes.ts       # Routing configuration
├── assets/                 # Static assets
├── styles.scss            # Global styles
└── index.html             # Main HTML file
```

## Key Components

### Home Page
- Hero section with company introduction
- Featured products showcase
- Company highlights and call-to-action

### Products Page
- Comprehensive product catalog
- Detailed specifications and features
- Product filtering and categorization
- Interactive product cards

### Services Page
- Service offerings and capabilities
- Support and maintenance information
- Training and consultation services

### About Page
- Company history and mission
- Core values and expertise
- Team and company statistics

### Contact Page
- Contact information and location
- Interactive contact form
- Multiple communication channels

## Customization

### Styling
- Primary colors: Blue (#3498db) and Dark Blue (#2c3e50)
- Font: Roboto (Google Fonts)
- Icons: Font Awesome 6
- Responsive breakpoints: 768px for mobile

### Content Updates
1. **Company Information**: Update text content in component templates
2. **Products**: Modify the products array in `products.component.ts`
3. **Services**: Update services data in `services.component.ts`
4. **Contact Info**: Update contact details in `contact.component.ts` and `footer.component.ts`

### Assets
- Replace placeholder favicon with actual company favicon
- Add product images to `src/assets/` directory
- Update company logo and branding elements

## Deployment

### GitHub Pages
```bash
ng build --base-href="/repository-name/"
# Upload dist/ folder contents to gh-pages branch
```

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist/abengineering-portfolio`

### Other Hosting
1. Build the project: `npm run build`
2. Upload the contents of `dist/abengineering-portfolio/` to your web server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary to AB Engineering. All rights reserved.

## Contact

For questions about this portfolio website:
- **Email**: info@abengineering.com
- **Phone**: +1 (555) 123-4567
- **Website**: [https://avengineering.vercel.app/](https://avengineering.vercel.app/)

## Support

If you encounter any issues or need assistance with the website:
1. Check the browser console for error messages
2. Ensure all dependencies are installed correctly
3. Verify Node.js and npm versions meet requirements
4. Contact the development team for technical support
