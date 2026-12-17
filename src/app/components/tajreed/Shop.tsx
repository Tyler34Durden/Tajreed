import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ShoppingCart, Filter, Minus, Plus, Trash2 } from 'lucide-react';
import { useCms } from '@/imports/CmsContext';
import { mapProduct, sortByOrder } from '@/imports/cmsMappers';
import { placeOrder } from '@/imports/cms';

// Product Types
type ProductCategory = 'tshirt' | 'poster' | 'trinket' | 'print' | 'other' | 'all';

interface Product {
  id: number;
  documentId?: string;
  title: string;
  artist: string;
  price: number;
  currency?: string;
  category: ProductCategory;
  image: string;
  description: string;
  sizes?: string[];
  stock: number;
  rotation: number;
  scale: number;
  offsetX: number;
  offsetY: number;
}

interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

// Product Catalog
const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "GLITCH EXISTENCE",
    artist: "Noor Al-Hashimi",
    price: 120,
    category: "tshirt",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop",
    description: "Heavy cotton tee. Distorted reality print. Oversized fit.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 15,
    rotation: -2,
    scale: 1.1,
    offsetX: -10,
    offsetY: 20
  },
  {
    id: 2,
    title: "VOID SIGNAL",
    artist: "Karim Hassan",
    price: 85,
    category: "poster",
    image: "https://images.unsplash.com/photo-1578926375605-eaf7559b1182?w=600&h=800&fit=crop",
    description: "A3 print on recycled paper. Raw edges. Signed edition.",
    stock: 50,
    rotation: 3,
    scale: 0.9,
    offsetX: 30,
    offsetY: -15
  },
  {
    id: 3,
    title: "STATIC PIN SET",
    artist: "Studio Void",
    price: 45,
    category: "trinket",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=700&h=900&fit=crop",
    description: "4 enamel pins. Black metal. Noise as jewelry.",
    stock: 30,
    rotation: -4,
    scale: 1,
    offsetX: -20,
    offsetY: 10
  },
  {
    id: 4,
    title: "FRACTURED LIGHT",
    artist: "Sarah Al-Mutairi",
    price: 450,
    category: "print",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=1000&fit=crop",
    description: "Limited edition print. 1/25. Museum quality. Certificate included.",
    stock: 3,
    rotation: 1,
    scale: 1.05,
    offsetX: 15,
    offsetY: -25
  },
  {
    id: 5,
    title: "DECAY HOODIE",
    artist: "Omar Khalid",
    price: 180,
    category: "tshirt",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=1000&fit=crop",
    description: "Heavy weight hoodie. Screen printed decay pattern. Premium cotton.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 20,
    rotation: -3,
    scale: 0.95,
    offsetX: 20,
    offsetY: 30
  },
  {
    id: 6,
    title: "NEON WOUND POSTER",
    artist: "Flux Collective",
    price: 95,
    category: "poster",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=700&h=1000&fit=crop",
    description: "A2 giclee print. Fluorescent inks. Unframed.",
    stock: 40,
    rotation: 2,
    scale: 1.15,
    offsetX: -30,
    offsetY: -10
  },
  {
    id: 7,
    title: "CORRUPTED TOTE",
    artist: "Dev Team",
    price: 65,
    category: "trinket",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=800&fit=crop",
    description: "Heavy canvas bag. Hand screen printed. Carries your chaos.",
    stock: 25,
    rotation: -1,
    scale: 1,
    offsetX: 10,
    offsetY: -20
  },
  {
    id: 8,
    title: "ABSTRACT NOTHING",
    artist: "Aisha B.",
    price: 110,
    category: "tshirt",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&h=1000&fit=crop",
    description: "100% organic cotton. Minimal print. Maximum void.",
    sizes: ["S", "M", "L", "XL"],
    stock: 12,
    rotation: 4,
    scale: 0.85,
    offsetX: -15,
    offsetY: 25
  },
  {
    id: 9,
    title: "NOISE STICKER PACK",
    artist: "Various Artists",
    price: 25,
    category: "trinket",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=800&fit=crop",
    description: "10 die-cut stickers. Weatherproof vinyl. Glitch aesthetics.",
    stock: 100,
    rotation: 2,
    scale: 0.9,
    offsetX: 25,
    offsetY: -30
  },
  {
    id: 10,
    title: "DIGITAL DECAY",
    artist: "Layla Joumblatt",
    price: 380,
    category: "print",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&h=900&fit=crop",
    description: "Fine art print. Archival quality. Signed & numbered. 1/50.",
    stock: 8,
    rotation: -2,
    scale: 1.1,
    offsetX: -25,
    offsetY: 15
  },
  {
    id: 11,
    title: "STATIC LONGSLEEVE",
    artist: "Noor Al-Hashimi",
    price: 145,
    category: "tshirt",
    image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&h=1000&fit=crop",
    description: "Long sleeve tee. Double-sided print. Heavyweight fabric.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 18,
    rotation: 1,
    scale: 1,
    offsetX: 10,
    offsetY: -10
  },
  {
    id: 12,
    title: "VOID ZINE #1",
    artist: "Tajreed Collective",
    price: 35,
    category: "trinket",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=800&fit=crop",
    description: "48 pages. Risograph printed. Limited first edition.",
    stock: 60,
    rotation: -3,
    scale: 0.95,
    offsetX: 20,
    offsetY: 20
  }
];

const getCurrency = (currency?: string) => currency || 'LYD';
const formatMoney = (amount: number, currency?: string) => `${amount} ${getCurrency(currency)}`;

interface ShopProps {
  onBack: () => void;
}

export const Shop: React.FC<ShopProps> = ({ onBack }) => {
  const { homePage } = useCms();
  const block = homePage?.shop;
  const cmsProducts = block?.products;
  const displayProducts = Array.isArray(cmsProducts) && cmsProducts.length
    ? sortByOrder(cmsProducts).map((product, index) => ({ ...PRODUCTS[index % PRODUCTS.length], ...mapProduct(product, index) }))
    : PRODUCTS;
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'low' | 'mid' | 'high'>('all');
  const [layoutSeed, setLayoutSeed] = useState(0);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState<any | null>(null);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  useEffect(() => {
    setLayoutSeed(Math.random());
  }, []);

  useEffect(() => {
    if (selectedProduct || isCartOpen || isCheckoutOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProduct, isCartOpen, isCheckoutOpen]);

  // Filter products
  const filteredProducts = displayProducts.filter(product => {
    if (activeFilter !== 'all' && product.category !== activeFilter) return false;

    if (priceFilter === 'low' && product.price > 100) return false;
    if (priceFilter === 'mid' && (product.price < 100 || product.price > 300)) return false;
    if (priceFilter === 'high' && product.price < 300) return false;

    return true;
  });

  // Cart functions
  const addToCart = (product: Product, size?: string) => {
    const existingItem = cart.find(item =>
      item.id === product.id && item.selectedSize === size
    );

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id && item.selectedSize === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1, selectedSize: size }]);
    }
  };

  const removeFromCart = (productId: number, size?: string) => {
    setCart(cart.filter(item =>
      !(item.id === productId && item.selectedSize === size)
    ));
  };

  const updateQuantity = (productId: number, size: string | undefined, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === productId && item.selectedSize === size) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCurrency = getCurrency(cart[0]?.currency || displayProducts[0]?.currency);
  const canCheckout = cart.length > 0 && cart.every((item) => Boolean(item.documentId));

  const handleCheckoutSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCheckoutError(null);
    setCheckoutSuccess(null);

    if (!canCheckout) {
      setCheckoutError('Checkout requires products loaded from the CMS.');
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = {
      customer_name: String(formData.get('customer_name') || ''),
      customer_email: String(formData.get('customer_email') || ''),
      customer_phone: String(formData.get('customer_phone') || ''),
      shipping_address: String(formData.get('shipping_address') || ''),
      city: String(formData.get('city') || ''),
      postal_code: String(formData.get('postal_code') || ''),
      notes: String(formData.get('notes') || ''),
      items: cart.map((item) => ({
        product_document_id: item.documentId,
        selected_size: item.selectedSize || '',
        quantity: item.quantity,
      })),
    };

    try {
      setIsSubmittingOrder(true);
      const order = await placeOrder(payload);
      setCheckoutSuccess(order);
      setCart([]);
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : 'Could not place order');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#F0F0F0] pt-32 px-4 md:px-12 pb-20 overflow-hidden relative">

      {/* Grunge Texture */}
      <div className="fixed inset-0 opacity-[0.15] pointer-events-none z-0 mix-blend-overlay">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMzUiLz48L3N2Zz4=')]"></div>
      </div>

      {/* Green Blobs */}
      <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-[#002E2A] rounded-full blur-[200px] opacity-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-[#1a4d3f] rounded-full blur-[180px] opacity-15 translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      {/* Header */}
      <div className="relative z-10 mb-12">
        <div className="flex items-start justify-between mb-8">
          <motion.button
            onClick={onBack}
            className="flex items-center gap-2 text-white/50 hover:text-[#E5E640] transition-colors group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-['Syne'] uppercase tracking-wider text-sm">Back</span>
          </motion.button>

          {/* Cart Button */}
          <motion.button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-3 px-6 py-3 bg-[#E5E640] text-black hover:bg-[#9DCA59] transition-all font-['Syne'] font-bold uppercase text-sm"
            whileHover={{ x: -5 }}
          >
            <ShoppingCart size={20} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#8B0000] text-white text-xs flex items-center justify-center rounded-full font-mono">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h1 className="font-['Syne'] text-5xl md:text-8xl lg:text-9xl text-[#E5E640] leading-none tracking-tight uppercase flex items-end gap-4">
            <span className="text-white">THE</span>
            <span>{block?.title || "SHOP"}</span>
            <span className="font-['Aref_Ruqaa'] text-3xl md:text-5xl lg:text-6xl text-[#E5E640]">دكان الفنانين</span>
          </h1>
          <p className="font-['Cairo'] text-lg md:text-xl text-white/60 max-w-2xl font-light italic">
            {block?.subtitle || "Underground merch. Rare drops. Authentic chaos."}
          </p>
        </motion.div>
      </div>

      {/* Filters - Grunge Style */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 mb-12 border-y border-white/10 py-6 space-y-4"
      >
        <div className="flex items-center gap-2 mb-4">
          <Filter size={16} className="text-[#9DCA59]" />
          <span className="font-mono text-xs uppercase tracking-widest text-white/40">Filter</span>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Category Filters */}
          {[
            { key: 'all', label: 'All', ar: 'الكل' },
            { key: 'tshirt', label: 'Apparel', ar: 'ملابس' },
            { key: 'poster', label: 'Posters', ar: 'ملصقات' },
            { key: 'print', label: 'Art Prints', ar: 'طباعات' },
            { key: 'trinket', label: 'Trinkets', ar: 'تذكارات' }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key as ProductCategory)}
              className={`px-4 py-2 border-2 font-['Syne'] text-sm uppercase transition-all ${
                activeFilter === filter.key
                  ? 'bg-[#E5E640] text-black border-[#E5E640]'
                  : 'bg-transparent text-white/60 border-white/10 hover:border-[#9DCA59] hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Price Filters */}
        <div className="flex flex-wrap gap-3">
          {[
            { key: 'all', label: 'All Prices' },
            { key: 'low', label: `< 100 ${cartCurrency}` },
            { key: 'mid', label: `100-300 ${cartCurrency}` },
            { key: 'high', label: `> 300 ${cartCurrency}` }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setPriceFilter(filter.key as any)}
              className={`px-3 py-1 font-mono text-xs uppercase border transition-all ${
                priceFilter === filter.key
                  ? 'bg-white/10 text-[#9DCA59] border-[#9DCA59]'
                  : 'bg-transparent text-white/40 border-white/5 hover:border-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="pt-2 text-xs font-mono text-white/30">
          Showing {filteredProducts.length} of {displayProducts.length} items
        </div>
      </motion.div>

      {/* Product Grid */}
      <div className="relative z-10 mb-32">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[280px]">
          {filteredProducts.map((product, index) => {
            const dynamicRotation = product.rotation + (Math.sin(layoutSeed * index) * 1.5);
            const dynamicOffsetX = product.offsetX + (Math.cos(layoutSeed * index) * 10);
            const dynamicOffsetY = product.offsetY + (Math.sin(layoutSeed * index) * 10);

            const spans = [
              "col-span-1 row-span-1",
              "col-span-1 row-span-2",
              "col-span-2 row-span-1",
              "col-span-1 row-span-1",
              "col-span-1 row-span-1",
              "md:col-span-2 md:row-span-2 col-span-2 row-span-1",
              "col-span-1 row-span-1",
              "col-span-1 row-span-2"
            ];

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: dynamicRotation,
                  x: dynamicOffsetX,
                  y: dynamicOffsetY
                }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.6,
                  type: "spring",
                  damping: 15
                }}
                whileHover={{
                  scale: 1.05,
                  rotate: 0,
                  x: 0,
                  y: 0,
                  zIndex: 20,
                  transition: { duration: 0.3 }
                }}
                onClick={() => {
                  setSelectedProduct(product);
                  setSelectedSize(product.sizes ? product.sizes[0] : "");
                }}
                className={`${spans[index % spans.length]} group cursor-pointer relative overflow-hidden`}
              >
                {/* Tape Effect */}
                {index % 3 === 0 && (
                  <div className="absolute -top-2 left-1/4 w-16 h-6 bg-[#d4c5a0] opacity-40 z-10 rotate-[-5deg] blur-[0.5px]"></div>
                )}

                <div className="relative w-full h-full border-4 border-[#1a1a1a] group-hover:border-[#E5E640] transition-colors duration-300 bg-black overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>

                  {/* Low Stock Badge */}
                  {product.stock < 10 && (
                    <div className="absolute top-3 right-3 bg-[#8B0000] text-white px-2 py-1 font-mono text-[9px] uppercase tracking-wider">
                      {product.stock} Left
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-['Syne'] text-sm md:text-lg font-bold text-white uppercase leading-tight mb-1">
                      {product.title}
                    </h3>
                    <p className="font-mono text-[9px] md:text-xs text-[#9DCA59] uppercase mb-2">
                      {product.artist}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="font-['Syne'] text-base md:text-xl font-bold text-[#E5E640]">
                        {formatMoney(product.price, product.currency)}
                      </p>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-mono text-white/60 uppercase">
                        View
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.9, rotate: 2 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#0a0a0a] border-4 border-[#E5E640] p-6 md:p-12 my-auto"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black border-2 border-white/20 hover:border-[#E5E640] hover:bg-[#E5E640] hover:text-black transition-all flex items-center justify-center group"
              >
                <X size={20} className="group-hover:rotate-90 transition-transform duration-300"/>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {/* Image */}
                <div className="relative aspect-[3/4] md:aspect-auto md:h-[600px] border-4 border-white/10 overflow-hidden">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-col justify-between space-y-6">
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-['Rubik_Glitch'] text-3xl md:text-5xl text-[#E5E640] uppercase leading-none mb-4">
                        {selectedProduct.title}
                      </h2>
                      <p className="font-mono text-sm text-[#9DCA59] uppercase tracking-wider mb-1">
                        By {selectedProduct.artist}
                      </p>
                      <p className="font-['Syne'] text-3xl font-bold text-white mt-4">
                        {formatMoney(selectedProduct.price, selectedProduct.currency)}
                      </p>
                    </div>

                    <div className="border-l-4 border-[#E5E640] pl-4">
                      <p className="font-['Cairo'] text-base text-white/80 leading-relaxed">
                        {selectedProduct.description}
                      </p>
                    </div>

                    {/* Size Selection */}
                    {selectedProduct.sizes && (
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-white/40 mb-3">
                          Select Size
                        </p>
                        <div className="flex gap-2 flex-wrap">
                          {selectedProduct.sizes.map(size => (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={`w-12 h-12 border-2 font-['Syne'] font-bold transition-all ${
                                selectedSize === size
                                  ? 'bg-[#E5E640] text-black border-[#E5E640]'
                                  : 'bg-transparent text-white border-white/20 hover:border-[#9DCA59]'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Stock Info */}
                    <div className="flex items-center gap-2 text-xs font-mono uppercase">
                      <div className={`w-2 h-2 ${selectedProduct.stock > 10 ? 'bg-[#9DCA59]' : 'bg-[#8B0000]'}`}></div>
                      <span className="text-white/60">
                        {selectedProduct.stock > 10 ? 'In Stock' : `Only ${selectedProduct.stock} left`}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        addToCart(selectedProduct, selectedSize);
                        setSelectedProduct(null);
                      }}
                      className="w-full py-4 bg-[#E5E640] hover:bg-[#9DCA59] text-black font-['Syne'] text-lg font-bold uppercase transition-all duration-300 hover:tracking-wider"
                    >
                      Add to Cart
                    </button>

                    <p className="text-xs text-white/30 font-mono text-center">
                      Shipping is calculated by Tajreed after checkout
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full md:w-[500px] bg-[#0a0a0a] border-l-4 border-[#E5E640] z-50 flex flex-col"
            >
              {/* Cart Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h2 className="font-['Syne'] text-2xl font-bold uppercase text-white">Your Cart</h2>
                  <p className="font-mono text-xs text-white/40 mt-1">{cartCount} items</p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-10 h-10 border-2 border-white/20 hover:border-[#E5E640] hover:bg-[#E5E640] hover:text-black transition-all flex items-center justify-center"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingCart size={64} className="text-white/10 mb-4" />
                    <p className="font-['Cairo'] text-white/40">Your cart is empty</p>
                    <p className="font-mono text-xs text-white/20 mt-2">Add some chaos to it</p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <motion.div
                      key={`${item.id}-${item.selectedSize}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4 bg-white/[0.02] border border-white/5 p-4 hover:border-[#9DCA59]/30 transition-colors"
                    >
                      <div className="w-20 h-24 bg-black border border-white/10 overflow-hidden shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-['Syne'] text-sm font-bold text-white uppercase leading-tight">
                            {item.title}
                          </h3>
                          <p className="font-mono text-[10px] text-[#9DCA59] uppercase mt-1">
                            {item.artist}
                          </p>
                          {item.selectedSize && (
                            <p className="font-mono text-[10px] text-white/40 mt-1">Size: {item.selectedSize}</p>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-black border border-white/10">
                            <button
                              onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-white/5 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="font-mono text-sm w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-white/5 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-['Syne'] text-sm font-bold text-white">
                              {formatMoney(item.price * item.quantity, item.currency)}
                            </span>
                            <button
                              onClick={() => removeFromCart(item.id, item.selectedSize)}
                              className="text-white/40 hover:text-[#8B0000] transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-white/10 space-y-4">
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex justify-between text-white/60">
                      <span>Subtotal</span>
                      <span>{formatMoney(cartTotal, cartCurrency)}</span>
                    </div>
                    <div className="flex justify-between text-white/60">
                      <span>Shipping</span>
                      <span>Calculated after checkout</span>
                    </div>
                    <div className="flex justify-between font-['Syne'] text-xl font-bold text-white pt-2 border-t border-white/10">
                      <span>Subtotal</span>
                      <span className="text-[#E5E640]">{formatMoney(cartTotal, cartCurrency)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setCheckoutError(null);
                      setCheckoutSuccess(null);
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    disabled={!canCheckout}
                    className="w-full py-4 bg-[#E5E640] hover:bg-[#9DCA59] text-black font-['Syne'] text-lg font-bold uppercase transition-all"
                  >
                    Checkout
                  </button>
                  {!canCheckout && (
                    <p className="text-xs text-[#E5E640] font-mono text-center">
                      Checkout is available for CMS products only.
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="relative w-full max-w-3xl bg-[#0a0a0a] border-4 border-[#9DCA59] p-8 my-auto"
            >
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 border-2 border-white/20 hover:border-[#E5E640] hover:bg-[#E5E640] hover:text-black transition-all flex items-center justify-center"
              >
                <X size={20} />
              </button>

              <h2 className="font-['Rubik_Glitch'] text-4xl md:text-5xl text-[#9DCA59] uppercase mb-8">
                Checkout
              </h2>

              {checkoutSuccess ? (
                <div className="space-y-6">
                  <div className="border border-[#9DCA59]/50 bg-[#9DCA59]/10 p-6">
                    <h3 className="font-['Syne'] text-2xl font-bold uppercase text-[#9DCA59] mb-3">
                      Order Received
                    </h3>
                    <p className="font-['Cairo'] text-white/70">
                      Your order number is <span className="font-mono text-white">{checkoutSuccess.order_number}</span>.
                    </p>
                    <p className="mt-2 font-mono text-sm text-white/40">
                      Total: {formatMoney(checkoutSuccess.total, checkoutSuccess.currency)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutSuccess(null);
                      setIsCheckoutOpen(false);
                    }}
                    className="w-full py-4 bg-[#9DCA59] hover:bg-[#E5E640] text-black font-['Syne'] text-xl font-bold uppercase transition-all"
                  >
                    Close
                  </button>
                </div>
              ) : (
              <form className="space-y-6" onSubmit={handleCheckoutSubmit}>
                {/* Contact Info */}
                <div className="space-y-4">
                  <h3 className="font-['Syne'] text-xl font-bold uppercase text-white border-b border-white/10 pb-2">
                    Contact
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      name="customer_name"
                      type="text"
                      placeholder="Full Name"
                      required
                      className="bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20"
                    />
                    <input
                      name="customer_email"
                      type="email"
                      placeholder="Email"
                      required
                      className="bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20"
                    />
                  </div>
                  <input
                    name="customer_phone"
                    type="tel"
                    placeholder="Phone Number"
                    required
                    className="w-full bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20"
                  />
                </div>

                {/* Shipping */}
                <div className="space-y-4">
                  <h3 className="font-['Syne'] text-xl font-bold uppercase text-white border-b border-white/10 pb-2">
                    Shipping
                  </h3>
                  <input
                    name="shipping_address"
                    type="text"
                    placeholder="Address"
                    required
                    className="w-full bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      name="city"
                      type="text"
                      placeholder="City"
                      required
                      className="bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20"
                    />
                    <input
                      name="postal_code"
                      type="text"
                      placeholder="Postal Code"
                      required
                      className="bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20"
                    />
                  </div>
                  <textarea
                    name="notes"
                    placeholder="Notes"
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20"
                  />
                </div>

                {/* Order Summary */}
                <div className="bg-white/[0.02] border border-white/5 p-6 space-y-3">
                  <h3 className="font-['Syne'] text-lg font-bold uppercase text-white mb-4">Order Summary</h3>
                  {cart.map(item => (
                    <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-sm font-mono">
                      <span className="text-white/60">
                        {item.title} {item.selectedSize && `(${item.selectedSize})`} x{item.quantity}
                      </span>
                      <span className="text-white">{formatMoney(item.price * item.quantity, item.currency)}</span>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-white/10 flex justify-between font-['Syne'] text-xl font-bold">
                    <span className="text-white">Subtotal</span>
                    <span className="text-[#9DCA59]">{formatMoney(cartTotal, cartCurrency)}</span>
                  </div>
                </div>

                {checkoutError && (
                  <div className="border border-[#8B0000]/60 bg-[#8B0000]/10 p-4 font-mono text-sm text-[#ffb4b4]">
                    {checkoutError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmittingOrder || !canCheckout}
                  className="w-full py-4 bg-[#9DCA59] hover:bg-[#E5E640] text-black font-['Syne'] text-xl font-bold uppercase transition-all hover:tracking-wider"
                >
                  {isSubmittingOrder ? 'Placing Order...' : 'Place Order'}
                </button>

                <p className="text-xs text-white/30 font-mono text-center">
                  No payment is collected yet. Orders are reviewed by the Tajreed team.
                </p>
              </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
