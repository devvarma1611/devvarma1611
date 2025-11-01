# ShopHub - Modern E-Commerce Website

A fully-featured, responsive shopping website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

### 🛍️ Shopping Experience
- **Product Catalog**: Browse 20+ products across multiple categories
- **Search & Filter**: Find products by name, description, or category
- **Product Details**: Detailed product pages with images, descriptions, ratings, and reviews
- **Related Products**: Discover similar items on product pages

### 🛒 Shopping Cart
- **Add to Cart**: Add products with custom quantities
- **Cart Management**: Update quantities or remove items
- **Persistent Cart**: Cart data saved in localStorage
- **Real-time Updates**: Live cart counter in navigation
- **Price Calculation**: Automatic subtotal, shipping, and tax calculations

### 💳 Checkout Process
- **Multi-step Form**: Contact information, shipping address, and payment details
- **Order Summary**: Review items and pricing before purchase
- **Free Shipping**: Automatic free shipping on orders over $50
- **Success Page**: Order confirmation after checkout

### 🎨 Design & UX
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Smooth Animations**: Hover effects and transitions
- **Accessible**: Semantic HTML and proper form labels

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Images**: Next.js Image optimization with Unsplash
- **Storage**: localStorage for cart persistence

## Project Structure

```
shop/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Homepage
│   ├── products/
│   │   ├── page.tsx            # Products listing page
│   │   └── [id]/
│   │       └── page.tsx        # Product detail page
│   ├── cart/
│   │   └── page.tsx            # Shopping cart page
│   └── checkout/
│       ├── page.tsx            # Checkout form
│       └── success/
│           └── page.tsx        # Order success page
├── components/
│   ├── Header.tsx              # Navigation header
│   ├── Footer.tsx              # Site footer
│   └── ProductCard.tsx         # Product card component
├── context/
│   └── CartContext.tsx         # Cart state management
├── data/
│   └── products.ts             # Product catalog data
├── types/
│   └── index.ts                # TypeScript interfaces
└── next.config.ts              # Next.js configuration
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd shop
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Product Categories

- **Electronics**: Headphones, smartwatches, cameras, speakers, record players
- **Clothing**: Jackets, t-shirts, shoes, bags
- **Home & Garden**: Plant pots, diffusers, cutting boards, pillows
- **Books**: Novel collections
- **Sports**: Yoga mats, water bottles, tents, resistance bands
- **Beauty**: Skincare sets, electric toothbrushes

## Key Features Implementation

### Cart Management
The shopping cart uses React Context API for global state management and localStorage for persistence:
- Add items with custom quantities
- Update quantities with +/- buttons
- Remove individual items
- Clear entire cart
- Automatic price calculations

### Responsive Design
Mobile-first approach with breakpoints:
- Mobile: Single column layout
- Tablet: 2-column product grid
- Desktop: 3-4 column product grid
- Sticky header and cart summary

### Search & Filter
Real-time filtering with:
- Text search across product names and descriptions
- Category dropdown filter
- Results counter
- Clear filters option

## Future Enhancements

Potential features to add:
- User authentication and accounts
- Order history
- Product reviews and ratings system
- Wishlist functionality
- Multiple payment methods
- Real-time inventory management
- Product recommendations
- Email notifications
- Admin dashboard

## License

This project is open source and available for educational purposes.

## Credits

- Product images from [Unsplash](https://unsplash.com)
- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
