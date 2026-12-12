import { useEffect, useState } from 'react'
import './App.css'
import Preloader from './components/Preloader.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import OrderConfirmationPage from './pages/OrderConfirmationPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import AccountPage from './pages/AccountPage.jsx'
import SellPage from './pages/SellPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const CART_KEY = 'ag-atelier-cart'
const WISHLIST_KEY = 'ag-atelier-wishlist'
const ACCOUNT_KEY = 'ag-atelier-account'
const SESSION_KEY = 'ag-atelier-session'
const ORDERS_KEY = 'ag-atelier-orders'
const SELLER_PRODUCTS_KEY = 'ag-atelier-seller-products'
const CURRENCY_KEY = 'ag-atelier-currency'
const SUPPORTED_CURRENCIES = ['USD', 'INR', 'EUR', 'GBP']
const CURRENCY_SYMBOLS = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£',
}

const DEFAULT_CART_ITEMS = [
  {
    id: 'p001',
    name: 'Essential Oversized Tee',
    price: 45,
    image: '/images/products/p001-tee.jpg',
    quantity: 1,
  },
  {
    id: 'p002',
    name: 'Utility Cargo Pants',
    price: 120,
    image: '/images/products/p002-trousers.jpg',
    quantity: 1,
  },
  {
    id: 'p003',
    name: 'Canvas Structure Tote',
    price: 65,
    image: '/images/products/p003-jacket.jpg',
    quantity: 2,
  },
]

const DEFAULT_WISHLIST_ITEMS = [
  {
    id: 'p001',
    name: 'Heavyweight Boxy Hoodie',
    price: 85,
    image: '/images/products/p001-tee.jpg',
    quantity: 1,
  },
  {
    id: 'p002',
    name: 'Tailored Cargo Trousers',
    price: 120,
    image: '/images/products/p002-trousers.jpg',
    quantity: 1,
  },
  {
    id: 'p011',
    name: 'Mock-Neck Knit Sweater',
    price: 95,
    image: '/images/products/p011-knit-sweater.jpg',
    quantity: 1,
  },
  {
    id: 'p012',
    name: 'Structured Canvas Tote',
    price: 45,
    image: '/images/products/p012-tote.jpg',
    quantity: 1,
  },
  {
    id: 'p007',
    name: 'Essential Washed Tee',
    price: 35,
    image: '/images/products/p007-studio-tee.jpg',
    quantity: 1,
  },
  {
    id: 'p019',
    name: 'Cuban Link Chain',
    price: 55,
    image: '/images/products/p019-chain.jpg',
    quantity: 1,
  },
]

const PAGE_TITLES = {
  home: 'AG ATELIER — Essentials for the Modern Wardrobe',
  shop: 'Shop All Products — AG ATELIER',
  'product-1': 'Essential Terracotta Hoodie — AG ATELIER',
  'product-2': 'Tailored Cargo Pant — AG ATELIER',
  'product-3': 'Architect Canvas Tote — AG ATELIER',
  cart: 'Your Cart — AG ATELIER',
  wishlist: 'Your Wishlist — AG ATELIER',
  checkout: 'Checkout — AG ATELIER',
  'order-confirmation': 'Order Confirmed — AG ATELIER',
  login: 'Login — AG ATELIER',
  signup: 'Create Account — AG ATELIER',
  'forgot-password': 'Reset Password — AG ATELIER',
  about: 'About Us — AG ATELIER',
  contact: 'Contact Us — AG ATELIER',
  account: 'My Account — AG ATELIER',
  sell: 'Sell with AG ATELIER',
  '404': 'Page Not Found — AG ATELIER',
}

function readArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function readSession() {
  try {
    const value = JSON.parse(localStorage.getItem(SESSION_KEY))
    if (
      value &&
      typeof value.name === 'string' &&
      typeof value.email === 'string'
    ) {
      return value
    }
    return null
  } catch {
    return null
  }
}

function readAccounts() {
  try {
    const saved = JSON.parse(localStorage.getItem(ACCOUNT_KEY))
    if (Array.isArray(saved)) {
      return saved.filter(
        (account) =>
          account &&
          typeof account.name === 'string' &&
          typeof account.email === 'string' &&
          typeof account.password === 'string'
      )
    }
    return saved &&
      typeof saved.name === 'string' &&
      typeof saved.email === 'string' &&
      typeof saved.password === 'string'
      ? [saved]
      : []
  } catch {
    return []
  }
}

function readSavedCurrency() {
  try {
    const saved = localStorage.getItem(CURRENCY_KEY)
    return SUPPORTED_CURRENCIES.includes(saved) ? saved : 'USD'
  } catch {
    return 'USD'
  }
}

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [currency, setCurrency] = useState(() => readSavedCurrency())
  const [exchangeRates, setExchangeRates] = useState({ USD: 1 })
  const [rateDate, setRateDate] = useState('')
  const [currencyLoading, setCurrencyLoading] = useState(false)
  const [currencyError, setCurrencyError] = useState('')
  const [cart, setCart] = useState(() => readArray(CART_KEY))
  const [wishlist, setWishlist] = useState(() => readArray(WISHLIST_KEY))
  const [session, setSession] = useState(() => readSession())
  const [orders, setOrders] = useState(() => readArray(ORDERS_KEY))
  const [sellerProducts, setSellerProducts] = useState(() =>
    readArray(SELLER_PRODUCTS_KEY).filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        Number(item.price) > 0 &&
        typeof item.image === 'string'
    )
  )

  // Fetch live exchange rates once on app load (USD is the base currency)
  async function fetchExchangeRates() {
    setCurrencyLoading(true)
    setCurrencyError('')
    try {
      const response = await fetch(
        'https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR,EUR,GBP'
      )
      if (!response.ok) {
        throw new Error('Failed to fetch exchange rates')
      }
      const data = await response.json()
      if (!data || !data.rates) {
        throw new Error('Invalid exchange rate response')
      }
      setExchangeRates({ USD: 1, ...data.rates })
      setRateDate(data.date || '')
    } catch {
      setExchangeRates({ USD: 1 })
      setCurrencyError(
        'Unable to load live exchange rates. Showing original USD ($) prices.'
      )
    } finally {
      setCurrencyLoading(false)
    }
  }

  useEffect(() => {
    fetchExchangeRates()
  }, [])

  function handleCurrencyChange(nextCurrency) {
    if (!SUPPORTED_CURRENCIES.includes(nextCurrency)) return
    setCurrency(nextCurrency)
    try {
      localStorage.setItem(CURRENCY_KEY, nextCurrency)
    } catch {
      // Ignore storage errors when saving currency preference.
    }
    if (
      nextCurrency !== 'USD' &&
      typeof exchangeRates[nextCurrency] !== 'number' &&
      !currencyLoading
    ) {
      fetchExchangeRates()
    }
  }

  // Convert USD product price for display only; internal prices stay in USD
  function formatMoney(usdAmount) {
    const numericAmount = Number(usdAmount)
    if (!Number.isFinite(numericAmount)) {
      return '$0.00'
    }

    const hasRate =
      currency === 'USD' || typeof exchangeRates[currency] === 'number'
    const activeCurrency = hasRate ? currency : 'USD'
    const rate = activeCurrency === 'USD' ? 1 : exchangeRates[activeCurrency]
    const convertedAmount = numericAmount * rate
    const symbol = CURRENCY_SYMBOLS[activeCurrency] || '$'

    return (
      symbol +
      convertedAmount.toLocaleString(
        activeCurrency === 'INR' ? 'en-IN' : 'en-US',
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      )
    )
  }

  let currencyNotice = ''
  let currencyNoticeIsError = false
  if (currency !== 'USD') {
    if (typeof exchangeRates[currency] === 'number') {
      currencyNotice = rateDate
        ? `Converted ${currency} prices are estimates based on latest daily exchange rates (${rateDate}).`
        : `Converted ${currency} prices are estimates based on latest daily exchange rates.`
    } else if (currencyLoading) {
      currencyNotice = `Loading ${currency} exchange rate... Showing USD ($) prices meanwhile.`
    } else if (currencyError) {
      currencyNotice = currencyError
      currencyNoticeIsError = true
    }
  }

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home
    window.scrollTo(0, 0)
  }, [currentPage])

  useEffect(() => {
    if (session) {
      document.body.classList.add('logged-in')
    } else {
      document.body.classList.remove('logged-in')
    }
  }, [session])

  function navigate(page) {
    if (page === 'cart' && localStorage.getItem(CART_KEY) === null) {
      localStorage.setItem(CART_KEY, JSON.stringify(DEFAULT_CART_ITEMS))
      setCart(DEFAULT_CART_ITEMS)
    }
    if (page === 'wishlist' && localStorage.getItem(WISHLIST_KEY) === null) {
      localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify(DEFAULT_WISHLIST_ITEMS)
      )
      setWishlist(DEFAULT_WISHLIST_ITEMS)
    }
    setCurrentPage(page)
  }

  function updateCart(nextCart) {
    setCart(nextCart)
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(nextCart))
    } catch {
      // Ignore storage errors when updating cart.
    }
  }

  function updateWishlist(nextWishlist) {
    setWishlist(nextWishlist)
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(nextWishlist))
    } catch {
      // Ignore storage errors when updating wishlist.
    }
  }

  function handleAddToCart(product, quantity = 1) {
    const existing = cart.find((item) => item.id === product.id)
    let nextCart
    if (existing) {
      nextCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + (quantity || 1) }
          : item
      )
    } else {
      nextCart = [...cart, { ...product, quantity: quantity || 1 }]
    }
    updateCart(nextCart)
  }

  function handleUpdateCartQty(productId, delta) {
    const nextCart = cart.map((item) =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    )
    updateCart(nextCart)
  }

  function handleRemoveFromCart(productId) {
    updateCart(cart.filter((item) => item.id !== productId))
  }

  function handleToggleWishlist(product) {
    const exists = wishlist.some((item) => item.id === product.id)
    if (exists) {
      updateWishlist(wishlist.filter((item) => item.id !== product.id))
    } else {
      updateWishlist([...wishlist, product])
    }
  }

  function handleRemoveWishlist(productId) {
    updateWishlist(wishlist.filter((item) => item.id !== productId))
  }

  function handleClearWishlist() {
    updateWishlist([])
  }

  function handleMoveToCart(productId) {
    const wanted = wishlist.find((item) => item.id === productId)
    if (wanted) {
      handleAddToCart(wanted, 1)
    }
    handleRemoveWishlist(productId)
  }

  function isInWishlist(productId) {
    return wishlist.some((item) => item.id === productId)
  }

  function handleSignup(newAccount) {
    const savedAccounts = readAccounts()
    if (
      savedAccounts.some(
        (saved) => saved.email.toLowerCase() === newAccount.email
      )
    ) {
      return {
        ok: false,
        error:
          'An account with this email already exists. Please sign in instead.',
      }
    }
    const nextAccounts = [...savedAccounts, newAccount]
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(nextAccounts))
      return { ok: true }
    } catch {
      return {
        ok: false,
        error:
          'Unable to save your account in this browser. Please check your browser storage settings.',
      }
    }
  }

  function handleLogin(email, password) {
    const saved = readAccounts().find(
      (candidate) =>
        candidate.email.toLowerCase() === email &&
        candidate.password === password
    )
    if (!saved) {
      return { ok: false, error: 'Incorrect email or password.' }
    }
    const nextSession = { name: saved.name, email: saved.email }
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
      setSession(nextSession)
      return { ok: true }
    } catch {
      return {
        ok: false,
        error: 'Unable to sign in because browser storage is unavailable.',
      }
    }
  }

  function handleLogout() {
    localStorage.removeItem(SESSION_KEY)
    setSession(null)
    navigate('home')
  }

  function handlePlaceOrder(order) {
    const nextOrders = [...orders, order]
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(nextOrders))
      localStorage.removeItem(CART_KEY)
      setOrders(nextOrders)
      setCart([])
      return true
    } catch {
      return false
    }
  }

  function handleCancelOrder(orderId) {
    if (!session) return
    const target = orders.find(
      (order) => order.id === orderId && order.email === session.email
    )
    if (!target || target.status === 'Cancelled') return
    if (!window.confirm('Cancel order #' + target.id + '?')) return

    const nextOrders = orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            status: 'Cancelled',
            cancelledAt: new Date().toISOString(),
          }
        : order
    )
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(nextOrders))
      setOrders(nextOrders)
    } catch {
      window.alert('Unable to cancel this order. Please try again.')
    }
  }

  function handleAddSellerProduct(newProduct) {
    const nextProducts = [...sellerProducts, newProduct]
    try {
      localStorage.setItem(SELLER_PRODUCTS_KEY, JSON.stringify(nextProducts))
      setSellerProducts(nextProducts)
      return true
    } catch {
      return false
    }
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const wishlistCount = wishlist.length

  const pagesWithoutMainNavbar = [
    'login',
    'signup',
    'forgot-password',
    'checkout',
    'order-confirmation',
    'sell',
  ]
  const showMainNavbar = !pagesWithoutMainNavbar.includes(currentPage)

  function renderPage() {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isInWishlist={isInWishlist}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'shop':
        return (
          <ShopPage
            onNavigate={navigate}
            searchQuery={searchQuery}
            sellerProducts={sellerProducts}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isInWishlist={isInWishlist}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'product-1':
      case 'product-2':
      case 'product-3':
        return (
          <ProductDetailPage
            productKey={currentPage}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isInWishlist={isInWishlist}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'cart':
        return (
          <CartPage
            cart={cart}
            onNavigate={navigate}
            onUpdateCartQty={handleUpdateCartQty}
            onRemoveFromCart={handleRemoveFromCart}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'wishlist':
        return (
          <WishlistPage
            wishlist={wishlist}
            onRemoveWishlist={handleRemoveWishlist}
            onClearWishlist={handleClearWishlist}
            onMoveToCart={handleMoveToCart}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'checkout':
        return (
          <CheckoutPage
            cart={cart}
            session={session}
            orders={orders}
            onNavigate={navigate}
            onPlaceOrder={handlePlaceOrder}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'order-confirmation':
        return (
          <OrderConfirmationPage
            session={session}
            orders={orders}
            onNavigate={navigate}
            onCancelOrder={handleCancelOrder}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'login':
        return <LoginPage onNavigate={navigate} onLogin={handleLogin} />
      case 'signup':
        return <SignupPage onNavigate={navigate} onSignup={handleSignup} />
      case 'forgot-password':
        return <ForgotPasswordPage onNavigate={navigate} />
      case 'about':
        return <AboutPage onNavigate={navigate} />
      case 'contact':
        return <ContactPage />
      case 'account':
        return (
          <AccountPage
            session={session}
            orders={orders}
            onNavigate={navigate}
            onLogout={handleLogout}
            onCancelOrder={handleCancelOrder}
            formatMoney={formatMoney}
            currencyNotice={currencyNotice}
            currencyNoticeIsError={currencyNoticeIsError}
          />
        )
      case 'sell':
        return (
          <SellPage
            onNavigate={navigate}
            onAddSellerProduct={handleAddSellerProduct}
          />
        )
      default:
        return <NotFoundPage onNavigate={navigate} />
    }
  }

  return (
    <>
      <Preloader />
      {showMainNavbar && (
        <Navbar
          currentPage={currentPage}
          onNavigate={navigate}
          cartCount={cartCount}
          wishlistCount={wishlistCount}
          session={session}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showSearch={currentPage !== '404'}
          currency={currency}
          onCurrencyChange={handleCurrencyChange}
        />
      )}
      {renderPage()}
      {currentPage === 'home' && <Footer onNavigate={navigate} />}
    </>
  )
}

export default App
