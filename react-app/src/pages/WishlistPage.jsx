function WishlistPage({
  wishlist,
  onRemoveWishlist,
  onClearWishlist,
  onMoveToCart,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  return (
    <main id="main-content" className="page-content">
      <div className="container">
        <div className="wishlist-header">
          <div>
            <h1 id="wishlist-heading">Your Wishlist</h1>
            <p className="wishlist-count" id="wishlist-count">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
              for later
            </p>
          </div>
          <button
            type="button"
            className="btn-clear-all"
            id="btn-clear-all"
            data-action="clear-wishlist"
            onClick={onClearWishlist}
          >
            Clear all
          </button>
        </div>

        {currencyNotice && (
          <p
            className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
          >
            {currencyNotice}
          </p>
        )}

        <div className="wishlist-grid" id="wishlist-grid">
          {wishlist.length ? (
            wishlist.map((item) => (
              <article
                className="product-card"
                id={`wl-${item.id}`}
                key={item.id}
              >
                <div className="product-card-image">
                  <img src={item.image} alt={item.name} />
                  <button
                    type="button"
                    className="btn-wishlist-remove"
                    data-action="remove-wishlist"
                    data-product-id={item.id}
                    aria-label={`Remove ${item.name} from wishlist`}
                    onClick={() => onRemoveWishlist(item.id)}
                  >
                    ✕
                  </button>
                </div>
                <div className="product-card-body">
                  <h3 className="product-card-name">{item.name}</h3>
                  <div className="product-card-price">
                    <span className="price-current">
                      {formatMoney(item.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn-move-to-cart"
                    data-action="move-to-cart"
                    data-product-id={item.id}
                    onClick={() => onMoveToCart(item.id)}
                  >
                    🛍 Move to Cart
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p className="empty-state">Your wishlist is empty.</p>
          )}
        </div>
      </div>
    </main>
  )
}

export default WishlistPage
