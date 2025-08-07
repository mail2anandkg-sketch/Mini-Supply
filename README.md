# 🛍️ Mini Supply - WhatsApp-Based Ordering System

A mini food/goods ordering system like Swiggy, but orders are completed via WhatsApp (no payment gateway, just manual processing).

## 🚀 Live Demo

**Production URL:** [https://mini-supply-whatsapp.vercel.app](https://mini-supply-whatsapp.vercel.app)

## 🎯 Features

### 👤 Customer Side
- ✅ Browse vendors by category/location (food, water, grocery, bakery)
- ✅ Product list with pricing and descriptions
- ✅ Cart & order summary with quantity controls
- ✅ WhatsApp order integration with pre-filled messages
- ✅ Multilingual support (English & Tamil)
- ✅ Responsive design for mobile and desktop

### 🛍️ Vendor Side
- ✅ Vendor profiles with ratings and delivery times
- ✅ Product catalog with images and pricing
- ✅ WhatsApp number auto-linked to orders
- ✅ Category-based filtering

### 💰 Subscription System
- ✅ **Basic Plan**: ₹299/month (20 products)
- ✅ **Pro Plan**: ₹599/month (50 products) ⭐ Most Popular
- ✅ **Premium Plan**: ₹999/month (Unlimited)
- ✅ Payment gateway integration (Razorpay)
- ✅ Subscription enforcement
- ✅ Admin dashboard

### 📞 WhatsApp Integration
Each "Order on WhatsApp" button opens:
```
https://wa.me/91xxxxxxxxxx?text=Hi, I want to order: 
1x 20L Water Can - ₹40
2x Biscuits - ₹20
Total: ₹60
Deliver to: [Your Address Here]
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd mini-swiggy-whatsapp
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy to Vercel**
```bash
vercel --prod
```

### Manual Deployment

1. **Build the project**
```bash
npm run build
```

2. **Start production server**
```bash
npm start
```

### Environment Variables

Create a `.env.local` file:
```env
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

## 🏗️ Project Structure

```
mini-swiggy-whatsapp/
├── app/                          # Next.js app directory
│   ├── cart/page.tsx            # Cart page with WhatsApp ordering
│   ├── vendor/[id]/page.tsx     # Vendor products page
│   ├── vendor/register/page.tsx # Vendor registration
│   ├── vendor/success/page.tsx  # Registration success
│   ├── pricing/page.tsx         # Subscription plans
│   ├── marketing/page.tsx       # Marketing materials
│   ├── admin/page.tsx           # Admin dashboard
│   ├── page.tsx                 # Home page with vendor listing
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/                   # Reusable components
│   ├── Header.tsx               # Navigation header
│   ├── VendorCard.tsx           # Vendor display card
│   ├── ProductCard.tsx          # Product display card
│   ├── SubscriptionCard.tsx     # Subscription plan card
│   └── MarketingPoster.tsx      # Marketing materials
├── context/                     # React contexts
│   ├── CartContext.tsx          # Cart state management
│   └── LangContext.tsx          # Language state management
├── utils/                       # Utilities and data
│   ├── data.ts                  # Mock vendor and product data
│   ├── langText.ts              # Multilingual text mappings
│   ├── subscriptionPlans.ts     # Subscription plans and pricing
│   ├── payment.ts               # Payment gateway integration
│   └── subscriptionEnforcement.ts # Subscription limits enforcement
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind CSS configuration
├── vercel.json                  # Vercel deployment config
└── README.md                    # This file
```

## 🧩 Core Components

### Data Structure
```typescript
interface Vendor {
  id: string;
  name: string;
  category: string;
  whatsapp: string;
  image?: string;
  description?: string;
  rating?: number;
  deliveryTime?: string;
}

interface Product {
  id: string;
  vendorId: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  available?: boolean;
}

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  duration: 'monthly' | 'yearly';
  features: string[];
  limits: {
    products: number;
    orders: number;
    categories: number;
    featured: boolean;
    analytics: boolean;
    support: boolean;
  };
}
```

### Key Features

#### 1. **Multilingual Support**
- English ↔ Tamil toggle
- All UI text translated
- Language preference saved in localStorage

#### 2. **Cart Management**
- Add/remove items
- Quantity controls
- Persistent cart (localStorage)
- Group items by vendor

#### 3. **WhatsApp Integration**
- Pre-filled order messages
- Vendor-specific WhatsApp numbers
- Order summary with totals
- Delivery address included

#### 4. **Subscription System**
- 3 pricing tiers
- Payment gateway integration
- Subscription enforcement
- Usage tracking

#### 5. **Admin Dashboard**
- Vendor management
- Subscription tracking
- Revenue analytics
- Platform statistics

#### 6. **Responsive Design**
- Mobile-first approach
- Tailwind CSS for styling
- Smooth animations and transitions

## 🎨 Customization

### Adding New Vendors
Edit `utils/data.ts`:
```typescript
export const vendors: Vendor[] = [
  {
    id: "new-vendor",
    name: "Your Vendor Name",
    category: "Category",
    whatsapp: "919876543210",
    description: "Vendor description",
    rating: 4.5,
    deliveryTime: "30-45 mins",
    image: "image-url"
  }
];
```

### Adding New Products
```typescript
export const products: Product[] = [
  {
    id: "new-product",
    vendorId: "vendor-id",
    name: "Product Name",
    price: 100,
    description: "Product description",
    available: true
  }
];
```

### Adding New Languages
Edit `utils/langText.ts`:
```typescript
export const langText = {
  en: { /* English translations */ },
  ta: { /* Tamil translations */ },
  hi: { /* Hindi translations */ }  // Add new language
};
```

## 💰 Revenue Model

### Subscription Plans
| Plan | Price | Products | Features |
|------|-------|----------|----------|
| Basic | ₹299/month | 20 | WhatsApp integration, Email support |
| Pro | ₹599/month | 50 | Featured listing, Priority support |
| Premium | ₹999/month | Unlimited | 24/7 support, Analytics |

### Projected Revenue
- 90 vendors × average ₹600 = **₹54,000/month**
- Annual recurring revenue: **₹648,000**

## 💡 Use Cases

### 🚰 Water Can Delivery
- User selects brand + quantity
- Orders via WhatsApp
- Vendor delivers to address

### 🍞 Local Bakery
- Daily menu shown
- Orders sent via WhatsApp
- Fresh bread delivery

### 🥬 Grocery Shops
- Fresh produce list
- Customer messages order
- Same-day delivery

### 🍽️ Mess/Tiffin Service
- Weekly meal plans
- Users subscribe via WhatsApp
- Regular delivery service

## 🔧 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API
- **Payment**: Razorpay integration
- **Deployment**: Vercel
- **Database**: Local storage (can be upgraded to PostgreSQL/MongoDB)

## 📱 Mobile App Version

For a no-code mobile app version using Glide:

1. **Create Google Sheets** with vendors and products data
2. **Build in Glide** with WhatsApp integration
3. **Deploy as mobile app**

## 🎯 Future Enhancements

- [ ] Real payment gateway integration
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Push notifications
- [ ] Order tracking system
- [ ] Customer reviews
- [ ] Delivery tracking
- [ ] Bulk order management
- [ ] Advanced analytics
- [ ] Multi-city expansion
- [ ] API for third-party integrations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For support or questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

---

**Built with ❤️ for local businesses and communities**


**Live Demo:** [https://mini-swiggy-whatsapp.vercel.app](https://mini-swiggy-whatsapp.vercel.app) 
