import { useState } from 'react'
import { ShoppingCart, Search, Menu, X, Heart, Star, PawPrint, Truck, Shield, Phone, Mail, MapPin, Facebook, Twitter, Instagram, ChevronRight } from 'lucide-react'

// بيانات المنتجات
const products = [
  {
    id: 1,
    name: 'طعام كلاب فاخر',
    price: 150,
    originalPrice: 200,
    image: '🦴',
    category: 'كلاب',
    rating: 4.8,
    reviews: 124,
    description: 'طعام صحي متكامل للكلاب بجميع الأعمار'
  },
  {
    id: 2,
    name: 'رمل قطط معطر',
    price: 85,
    originalPrice: 100,
    image: '🐱',
    category: 'قطط',
    rating: 4.6,
    reviews: 89,
    description: 'رمل قطط عالي الامتصاص برائحة منعشة'
  },
  {
    id: 3,
    name: 'لعبة كرة تفاعلية',
    price: 45,
    originalPrice: 60,
    image: '⚽',
    category: 'لعب',
    rating: 4.9,
    reviews: 256,
    description: 'لعبة ممتعة لتطوير مهارات حيوانك الأليف'
  },
  {
    id: 4,
    name: 'سرير مريح للحيوانات',
    price: 299,
    originalPrice: 399,
    image: '🛏️',
    category: 'أثاث',
    rating: 4.7,
    reviews: 67,
    description: 'سرير ناعم ومريح لنوم هانئ'
  },
  {
    id: 5,
    name: 'طعام أسماك استوائي',
    price: 55,
    originalPrice: 70,
    image: '🐠',
    category: 'أسماك',
    rating: 4.5,
    reviews: 43,
    description: 'غذاء متكامل للأسماك الاستوائية'
  },
  {
    id: 6,
    name: 'حقيبة نقل الحيوانات',
    price: 180,
    originalPrice: 220,
    image: '🎒',
    category: 'إكسسوارات',
    rating: 4.8,
    reviews: 91,
    description: 'حقيبة آمنة ومريحة لنقل حيوانك الأليف'
  },
  {
    id: 7,
    name: 'فرشاة تنظيف الفراء',
    price: 35,
    originalPrice: 45,
    image: '🖌️',
    category: 'عناية',
    rating: 4.6,
    reviews: 178,
    description: 'فرشاة احترافية لتنظيف وفك تشابك الفراء'
  },
  {
    id: 8,
    name: 'طقم أطباق طعام',
    price: 75,
    originalPrice: 95,
    image: '🍽️',
    category: 'إكسسوارات',
    rating: 4.7,
    reviews: 112,
    description: 'طقم أنيق من الأطباق المقاومة للانزلاق'
  }
]

const categories = ['الكل', 'كلاب', 'قطط', 'أسماك', 'طيور', 'لعب', 'أثاث', 'عناية', 'إكسسوارات']

const features = [
  {
    icon: <Truck className="w-8 h-8" />,
    title: 'شحن سريع',
    description: 'توصيل خلال 24 ساعة'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'ضمان الجودة',
    description: 'منتجات أصلية 100%'
  },
  {
    icon: <Phone className="w-8 h-8" />,
    title: 'دعم فني',
    description: 'خدمة عملاء 24/7'
  },
  {
    icon: <PawPrint className="w-8 h-8" />,
    title: 'حب الحيوانات',
    description: 'نهتم بحيواناتك كما تهتم بها أنت'
  }
]

function App() {
  const [cartItems, setCartItems] = useState([])
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('الكل')
  const [searchQuery, setSearchQuery] = useState('')
  const [wishlist, setWishlist] = useState([])

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId))
  }

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'الكل' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-primary-500 p-2 rounded-full">
                <PawPrint className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">بيت البaws</h1>
                <p className="text-sm text-gray-500">متجر الحيوانات الأليفة</p>
              </div>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="ابحث عن منتجات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pr-10"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* Wishlist */}
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Heart className="w-6 h-6 text-gray-600" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingCart className="w-6 h-6 text-gray-600" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 hover:bg-gray-100 rounded-full"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث عن منتجات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pr-10"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="container mx-auto px-4 py-4">
              <ul className="space-y-2">
                <li><a href="#" className="block py-2 text-gray-700 hover:text-primary-500">الرئيسية</a></li>
                <li><a href="#products" className="block py-2 text-gray-700 hover:text-primary-500">المنتجات</a></li>
                <li><a href="#about" className="block py-2 text-gray-700 hover:text-primary-500">من نحن</a></li>
                <li><a href="#contact" className="block py-2 text-gray-700 hover:text-primary-500">اتصل بنا</a></li>
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              كل ما يحتاجه حيوانك الأليف في مكان واحد
            </h2>
            <p className="text-xl mb-8 opacity-90">
              نقدم أفضل المنتجات عالية الجودة لحيواناتك الأليفة بأسعار منافسة وخدمة توصيل سريعة
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#products" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                تسوق الآن
              </a>
              <a href="#features" className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary-600 transition-all">
                اكتشف المزيد
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">التصنيفات</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-bold transition-all ${
                  selectedCategory === category
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-primary-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">منتجاتنا المميزة</h2>
          
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500">لا توجد منتجات تطابق بحثك</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="card group">
                  <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 p-8 h-48 flex items-center justify-center">
                    <span className="text-7xl group-hover:scale-110 transition-transform duration-300">{product.image}</span>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 left-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors"
                    >
                      <Heart 
                        className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                      />
                    </button>
                    {product.originalPrice > product.price && (
                      <span className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% خصم
                      </span>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <span className="text-sm text-primary-600 font-bold">{product.category}</span>
                    <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">({product.reviews})</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-primary-600">{product.price} ر.س</span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-gray-400 line-through mr-2">{product.originalPrice} ر.س</span>
                        )}
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-primary-500 hover:bg-primary-600 text-white p-3 rounded-full transition-colors shadow-lg"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Shopping Cart Sidebar */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-4 left-4 bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full z-50 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800">سلة التسوق</h3>
            <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              {cartCount} منتجات
            </span>
          </div>
          
          <div className="max-h-48 overflow-y-auto mb-4 space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <span className="text-2xl">{item.image}</span>
                <div className="flex-1">
                  <p className="font-bold text-sm text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.quantity} × {item.price} ر.س</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-gray-700">المجموع:</span>
              <span className="text-2xl font-bold text-primary-600">{cartTotal} ر.س</span>
            </div>
            <button className="btn-primary w-full">
              إتمام الشراء
            </button>
          </div>
        </div>
      )}

      {/* Newsletter Section */}
      <section className="py-16 bg-primary-500 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">اشترك في نشرتنا البريدية</h2>
            <p className="mb-8 opacity-90">احصل على أحدث العروض والخصومات الحصرية مباشرة إلى بريدك الإلكتروني</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-6 py-4 rounded-lg text-gray-800 outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                اشترك الآن
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary-500 p-2 rounded-full">
                  <PawPrint className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">بيت البaws</h3>
              </div>
              <p className="text-gray-400 mb-4">
                وجهتك الأولى لكل مستلزمات الحيوانات الأليفة. جودة عالية وأسعار منافسة.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-primary-500 transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="hover:text-primary-500 transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="hover:text-primary-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-primary-500 transition-colors">الرئيسية</a></li>
                <li><a href="#products" className="hover:text-primary-500 transition-colors">المنتجات</a></li>
                <li><a href="#about" className="hover:text-primary-500 transition-colors">من نحن</a></li>
                <li><a href="#contact" className="hover:text-primary-500 transition-colors">اتصل بنا</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">التصنيفات</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-primary-500 transition-colors">كلاب</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">قطط</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">أسماك</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">طيور</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">تواصل معنا</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+966 50 000 0000</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@petshop.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 متجر الحيوانات الأليفة. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
