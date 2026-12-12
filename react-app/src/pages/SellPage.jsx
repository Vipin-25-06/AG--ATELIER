import { useState } from 'react'

function SellPage({ onNavigate, onAddSellerProduct }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [origin, setOrigin] = useState('atelier')
  const [creator, setCreator] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function saveProduct(image) {
    const newProduct = {
      id: 'seller-' + Date.now().toString(36),
      name: name.trim(),
      price: Number(price),
      image,
      origin,
      artist: creator.trim(),
      createdAt: new Date().toISOString(),
    }

    const saved = onAddSellerProduct(newProduct)
    if (!saved) {
      setErrorMessage(
        'Could not save this product. Try a smaller image or check browser storage.'
      )
      return
    }

    onNavigate('shop')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
      return
    }

    const numericPrice = Number(price)
    if (
      !name.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0 ||
      (!imageUrl.trim() && !imageFile) ||
      (origin === 'artist' && !creator.trim())
    ) {
      setErrorMessage(
        'Enter product details and provide an image URL or choose an image file.'
      )
      return
    }

    if (imageFile) {
      if (!imageFile.type || imageFile.type.indexOf('image/') !== 0) {
        setErrorMessage('Choose a valid image file.')
        return
      }
      if (imageFile.size > 1572864) {
        setErrorMessage('Please choose an image smaller than 1.5 MB.')
        return
      }
      const reader = new FileReader()
      reader.onload = () => saveProduct(reader.result)
      reader.onerror = () =>
        setErrorMessage('Could not read that image. Please try another file.')
      reader.readAsDataURL(imageFile)
      return
    }

    saveProduct(imageUrl.trim())
  }

  return (
    <>
      <header className="site-header">
        <nav className="navbar">
          <a
            className="nav-logo"
            href="#home"
            onClick={(e) => handleNav(e, 'home')}
          >
            AG ATELIER
          </a>
          <a
            className="nav-link"
            href="#shop"
            onClick={(e) => handleNav(e, 'shop')}
          >
            Shop
          </a>
        </nav>
      </header>

      <main className="container page-content">
        <section className="seller-page">
          <h1>Sell with AG ATELIER</h1>
          <p>
            List an AG ATELIER product or share a piece made by a local artist.
          </p>
          <form
            className="seller-form"
            id="seller-product-form"
            onSubmit={handleSubmit}
          >
            <label htmlFor="seller-product-name">Product name</label>
            <input
              id="seller-product-name"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label htmlFor="seller-product-price">Price ($)</label>
            <input
              id="seller-product-price"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            <label htmlFor="seller-product-image">
              Product image URL (optional)
            </label>
            <input
              id="seller-product-image"
              type="url"
              placeholder="https://example.com/product.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />

            <label htmlFor="seller-product-file">
              Or choose an image from your PC
            </label>
            <input
              id="seller-product-file"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setImageFile(e.target.files ? e.target.files[0] : null)
              }
            />
            <p className="seller-help">
              Choose a URL or upload an image file (up to 1.5 MB).
            </p>

            <label htmlFor="seller-product-origin">Product by</label>
            <select
              id="seller-product-origin"
              required
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            >
              <option value="atelier">AG ATELIER</option>
              <option value="artist">Local Artist</option>
            </select>

            <label htmlFor="seller-product-creator">Artist / maker name</label>
            <input
              id="seller-product-creator"
              maxLength={60}
              placeholder="Required for local artist products"
              required={origin === 'artist'}
              value={creator}
              onChange={(e) => setCreator(e.target.value)}
            />
            <p className="seller-help">
              Products you add appear in the shop on this browser and can be
              filtered by maker.
            </p>

            <p className="seller-error" id="seller-error" hidden={!errorMessage}>
              {errorMessage ||
                'Could not save this product in this browser. Check storage availability.'}
            </p>

            <button type="submit" className="btn btn-primary">
              Add product to shop
            </button>
          </form>
        </section>
      </main>
    </>
  )
}

export default SellPage
