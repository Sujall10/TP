import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Clock, ShoppingCart, ChevronRight, Star, MessageCircle } from 'lucide-react';

const PaanSodaWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const [activeSection, setActiveSection] = useState('home');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    address: '',
    items: []
  });
  const [orders, setOrders] = useState([]);

  const products = [
    {
      id: 1,
      name: 'Meetha Paan',
      price: 49,
      category: 'paan',
      image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=500&h=500&fit=crop',
      description: 'Traditional sweet paan with gulkand and rose petals'
    },
    {
      id: 2,
      name: 'Chocolate Paan',
      price: 69,
      category: 'paan',
      image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=500&h=500&fit=crop',
      description: 'Fusion paan with premium chocolate filling'
    },
    {
      id: 3,
      name: 'Fire Paan',
      price: 89,
      category: 'paan',
      image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=500&h=500&fit=crop',
      description: 'Signature fire paan with exotic spices'
    },
    {
      id: 4,
      name: 'Ice Cream Soda',
      price: 79,
      category: 'soda',
      image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500&h=500&fit=crop',
      description: 'Classic ice cream float with refreshing soda'
    },
    {
      id: 5,
      name: 'Rose Shikanji',
      price: 59,
      category: 'soda',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&h=500&fit=crop',
      description: 'Rose-flavored traditional lemonade'
    },
    {
      id: 6,
      name: 'Kala Khatta',
      price: 49,
      category: 'soda',
      image: 'https://images.unsplash.com/photo-1541544181051-e46607bc22a4?w=500&h=500&fit=crop',
      description: 'Nostalgic black currant flavored soda'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'The best paan I have ever tasted! Authentic flavors with a modern twist.',
      location: 'Ahmedabad'
    },
    {
      name: 'Rahul Mehta',
      rating: 5,
      text: 'Their chocolate paan is absolutely divine. A must-try for everyone!',
      location: 'Surat'
    },
    {
      name: 'Anjali Patel',
      rating: 5,
      text: 'Fresh, hygienic, and delicious. The ice cream soda is my favorite!',
      location: 'Vadodara'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    loadOrders();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const loadOrders = async () => {
    try {
      const result = await window.storage.list('order:');
      if (result && result.keys) {
        const orderPromises = result.keys.map(async (key) => {
          const data = await window.storage.get(key);
          return data ? JSON.parse(data.value) : null;
        });
        const loadedOrders = await Promise.all(orderPromises);
        setOrders(loadedOrders.filter(o => o !== null));
      }
    } catch (error) {
      console.log('No orders yet');
    }
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    
    if (!orderForm.name || !orderForm.phone || !orderForm.address || cart.length === 0) {
      alert('Please fill all fields and add items to cart');
      return;
    }

    const order = {
      ...orderForm,
      items: cart,
      total: getTotalPrice(),
      timestamp: new Date().toISOString(),
      orderId: `ORD${Date.now()}`
    };

    try {
      await window.storage.set(`order:${order.orderId}`, JSON.stringify(order));
      
      const message = `*New Order from ${order.name}*%0A%0A*Order ID:* ${order.orderId}%0A*Phone:* ${order.phone}%0A*Address:* ${order.address}%0A%0A*Items:*%0A${cart.map(item => `${item.name} x${item.quantity} - ₹${item.price * item.quantity}`).join('%0A')}%0A%0A*Total: ₹${order.total}*`;
      
      window.open(`https://wa.me/919999999999?text=${message}`, '_blank');
      
      setCart([]);
      setShowCart(false);
      setOrderForm({ name: '', phone: '', address: '', items: [] });
      alert('Order placed successfully! We will contact you shortly via WhatsApp.');
      loadOrders();
    } catch (error) {
      console.error('Error saving order:', error);
      alert('Error placing order. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-amber-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-amber-500 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold text-xl">PS</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                Paan & Soda
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-rose-600 transition-colors duration-300 font-medium relative group"
                  onClick={() => setActiveSection(item.toLowerCase())}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowCart(true)}
                className="relative p-2 text-gray-700 hover:text-rose-600 transition-colors"
              >
                <ShoppingCart size={24} />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                    {cart.length}
                  </span>
                )}
              </button>
              <button
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t animate-slideDown">
            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-4 py-3 text-gray-700 hover:bg-rose-50 transition-colors"
                onClick={() => {
                  setIsMenuOpen(false);
                  setActiveSection(item.toLowerCase());
                }}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-rose-300 rounded-full filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-amber-300 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-300 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center animate-fadeIn">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent animate-gradient">
              Authentic Flavors,
              <br />Modern Twist
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience the legacy of traditional paan and refreshing sodas crafted with premium ingredients
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#menu"
                className="px-8 py-4 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                Explore Menu
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white text-rose-600 rounded-full font-semibold border-2 border-rose-600 hover:bg-rose-600 hover:text-white transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                <MessageCircle className="mr-2 group-hover:rotate-12 transition-transform" size={20} />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { icon: '🏆', text: '100% Authentic', subtext: 'Traditional recipes' },
              { icon: '✨', text: 'Premium Quality', subtext: 'Fresh ingredients' },
              { icon: '🚀', text: 'Fast Delivery', subtext: 'Within 30 mins' }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-4xl mb-2">{item.icon}</div>
                <div className="font-semibold text-gray-800">{item.text}</div>
                <div className="text-sm text-gray-600">{item.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
              Our Signature Menu
            </h2>
            <p className="text-gray-600 text-lg">Handcrafted with love, served with passion</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="group bg-gradient-to-br from-white to-rose-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-rose-600 font-bold">₹{product.price}</span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-bold mt-2 mb-2 text-gray-800">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-rose-50 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 text-lg">Real reviews from real people</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#F43F5E" className="text-rose-600" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                Our Story
              </h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                At Paan & Soda, we celebrate India's rich culinary heritage while embracing modern innovation. 
                Our journey began with a simple mission: to bring the authentic taste of traditional paan and 
                refreshing sodas to the modern generation.
              </p>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Every paan is handcrafted using premium, fresh ingredients sourced from across India. 
                We maintain the highest standards of hygiene while preserving the authentic flavors that 
                make our products truly special.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-rose-50 rounded-xl">
                  <div className="text-3xl font-bold text-rose-600 mb-2">10K+</div>
                  <div className="text-gray-700">Happy Customers</div>
                </div>
                <div className="p-4 bg-amber-50 rounded-xl">
                  <div className="text-3xl font-bold text-amber-600 mb-2">50+</div>
                  <div className="text-gray-700">Unique Flavors</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-400 to-amber-400 rounded-3xl transform rotate-6"></div>
              <img
                src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=800&h=600&fit=crop"
                alt="About Us"
                className="relative rounded-3xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-rose-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
            <p className="text-rose-100 text-lg">We'd love to hear from you</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <a
              href="tel:+919999999999"
              className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl text-center hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
            >
              <Phone size={32} className="mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Call Us</h3>
              <p className="text-rose-100">+91 99999 99999</p>
            </a>
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl text-center hover:bg-white/20 transform hover:scale-105 transition-all duration-300">
              <MapPin size={32} className="mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Visit Us</h3>
              <p className="text-rose-100">Ahmedabad, Gujarat</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl text-center hover:bg-white/20 transform hover:scale-105 transition-all duration-300">
              <Clock size={32} className="mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Open Hours</h3>
              <p className="text-rose-100">10 AM - 11 PM Daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-amber-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">PS</span>
            </div>
            <span className="text-2xl font-bold">Paan & Soda</span>
          </div>
          <p className="text-gray-400 mb-4">
            Bringing authentic flavors to your doorstep
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 Paan & Soda. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowCart(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slideInRight">
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-2xl font-bold">Your Cart</h2>
                <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-500 mt-20">
                    <ShoppingCart size={64} className="mx-auto mb-4 opacity-20" />
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-rose-600 font-semibold">₹{item.price}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t p-6 bg-gray-50">
                  <form onSubmit={handleOrderSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={orderForm.name}
                      onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      required
                    />
                    <textarea
                      placeholder="Delivery Address"
                      value={orderForm.address}
                      onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      rows="3"
                      required
                    ></textarea>
                    
                    <div className="flex justify-between items-center text-xl font-bold mb-4">
                      <span>Total:</span>
                      <span className="text-rose-600">₹{getTotalPrice()}</span>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
                    >
                      <MessageCircle className="mr-2" size={20} />
                      Order via WhatsApp
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.3s ease-out;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default PaanSodaWebsite;