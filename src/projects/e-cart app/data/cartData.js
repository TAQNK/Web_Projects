export const initialCartData = {
  storeName: "MÉRCH",

  announcement: "FREE SHIPPING ON ORDERS ABOVE ₹4,999",

  shippingThreshold: 4999,
  deliveryFee: 99,

  deliveryMessage: "Estimated delivery: 23–25 December",

  navLinks: ["New Arrivals", "Men", "Women", "Accessories"],

  perks: [
    {
      id: 1,
      title: "Secure Payment",
      description: "100% protected transactions",
      icon: "shield",
    },
    {
      id: 2,
      title: "Easy Returns",
      description: "7-day hassle-free returns",
      icon: "return",
    },
    {
      id: 3,
      title: "Fast Delivery",
      description: "Quick and reliable shipping",
      icon: "delivery",
    },
  ],

  items: [
    {
      id: 1,
      name: "Studio Wireless Headphones",
      brand: "Sony",
      category: "Electronics",
      variant: "Midnight Black",
      price: 2499,
      originalPrice: 3499,
      quantity: 1,
      rating: 4.8,
      reviews: 1240,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=85",
      badge: "BESTSELLER",
    },
    {
      id: 2,
      name: "Essential Everyday Sneakers",
      brand: "Nike",
      category: "Footwear",
      variant: "Red / White · UK 9",
      price: 3299,
      originalPrice: 4599,
      quantity: 1,
      rating: 4.6,
      reviews: 860,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=85",
      badge: "POPULAR",
    },
    {
      id: 3,
      name: "Minimal Analog Watch",
      brand: "Fossil",
      category: "Accessories",
      variant: "Silver / White",
      price: 1899,
      originalPrice: 2799,
      quantity: 1,
      rating: 4.7,
      reviews: 520,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=85",
      badge: "TRENDING",
    },
    {
      id: 4,
      name: "Urban Everyday Backpack",
      brand: "Daily Objects",
      category: "Bags",
      variant: "Charcoal Grey",
      price: 1499,
      originalPrice: 1999,
      quantity: 1,
      rating: 4.5,
      reviews: 310,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&auto=format&fit=crop&q=85",
      badge: "NEW",
    },
  ],

  savedItems: [],
};