# WinX E-Commerce Platform

A modern e-commerce platform built with Angular and Node.js, featuring a comprehensive product catalog, shopping cart, and admin panel.

## Features

### Customer Features
- **Homepage**: Hero section, featured collections, brand partnerships
- **Product Catalog**: Advanced filtering, search, product details
- **Shopping Cart**: Add to cart, quantity management, checkout
- **User Authentication**: Registration, login, profile management
- **Responsive Design**: Mobile-first approach with modern UI

### Admin Features (Coming Soon)
- **Product Management**: Add, edit, delete products with image upload
- **Inventory Management**: Stock tracking, low stock alerts
- **Order Management**: Order processing and fulfillment
- **Analytics Dashboard**: Sales reports and performance metrics
- **Content Management**: Homepage banners and content

## Technology Stack

### Frontend
- **Angular 17+** - Modern web framework
- **Angular Material** - UI component library
- **SCSS** - Styling with design system
- **NgRx** - State management (optional)
- **TypeScript** - Type-safe development

### Backend (Development)
- **JSON Server** - Mock REST API for rapid prototyping
- **Node.js** - Runtime environment

### Design System
- **Color Palette**: Black, White, Gray tones with accent colors
- **Typography**: Helvetica Neue font family
- **Components**: Buttons, cards, badges, forms with consistent styling
- **Responsive**: Mobile-first breakpoint system

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v8 or higher)
- Angular CLI (optional, included in dependencies)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd winx-ecommerce
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development servers:**
   ```bash
   # Start both JSON server and Angular dev server
   npm run dev
   
   # Or start them separately:
   npm run json-server  # Starts JSON server on port 3000
   npm start           # Starts Angular dev server on port 4200
   ```

4. **Open your browser:**
   - Frontend: http://localhost:4200
   - API: http://localhost:3000

### Available Scripts

- `npm start` - Start Angular development server
- `npm run build` - Build the project for production
- `npm test` - Run unit tests
- `npm run json-server` - Start JSON server only
- `npm run dev` - Start both servers concurrently

## Project Structure

```
src/
├── app/
│   ├── core/                    # Singleton services, guards, models
│   │   ├── services/           # Business logic services
│   │   ├── guards/             # Route guards
│   │   ├── interceptors/       # HTTP interceptors
│   │   └── models/             # TypeScript interfaces
│   ├── shared/                 # Reusable components and utilities
│   │   ├── components/         # Shared components
│   │   ├── pipes/              # Custom pipes
│   │   └── directives/         # Custom directives
│   ├── features/               # Feature modules
│   │   ├── home/               # Homepage
│   │   ├── products/           # Product catalog
│   │   ├── cart/               # Shopping cart
│   │   ├── checkout/           # Checkout process
│   │   ├── user/               # User management
│   │   └── admin/              # Admin panel
│   └── layouts/                # Layout components
├── assets/                     # Static assets
│   ├── images/                 # Images and media
│   ├── styles/                 # SCSS files
│   └── icons/                  # Icon assets
└── environments/               # Environment configurations
```

## Design Reference

The design is based on modern e-commerce platforms with:
- Clean, minimalist aesthetic
- Product grid layouts with hover effects
- Professional product photography
- Consistent typography and spacing
- Mobile-responsive design

### Key Design Elements
- **Header**: Logo, navigation, search bar, cart icon
- **Product Cards**: Images, pricing, ratings, badges
- **Filtering**: Sidebar with collapsible sections
- **Footer**: Company info, customer service, social links

## API Endpoints

The JSON server provides these endpoints:

### Products
- `GET /products` - Get all products with filtering
- `GET /products/:id` - Get single product
- `GET /categories` - Get product categories

### Cart & Orders
- `GET /cart` - Get cart items
- `POST /cart` - Add item to cart
- `GET /orders` - Get orders

### Content
- `GET /banners` - Get homepage banners
- `GET /content` - Get page content

## Development Roadmap

### Phase 1: ✅ Foundation Complete
- [x] Angular project setup
- [x] JSON Server configuration
- [x] Core architecture and services
- [x] Styling system and design tokens
- [x] Main layout with header and footer
- [x] Homepage with hero section

### Phase 2: 🚧 In Progress
- [ ] Product listing and filtering
- [ ] Product detail pages
- [ ] Shopping cart functionality
- [ ] Search implementation

### Phase 3: 📋 Planned
- [ ] User authentication
- [ ] Checkout process
- [ ] Order management
- [ ] Admin panel basics

### Phase 4: 🔮 Future
- [ ] Advanced admin features
- [ ] Payment integration
- [ ] Analytics dashboard
- [ ] Performance optimization

## Contributing

1. Follow the established project structure
2. Use the design system variables and mixins
3. Write TypeScript with strict typing
4. Add unit tests for new components
5. Follow Angular style guide conventions

## License

This project is part of a learning exercise for building modern e-commerce platforms.

---

**Version**: 1.0.0  
**Last Updated**: September 25, 2025  
**Framework**: Angular 17+
