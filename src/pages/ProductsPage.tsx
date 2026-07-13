import { useMemo, useState } from 'react'
import { PRODUCTS } from '../data/products'
import ProductIcon from '../components/ProductIcon'
import '../components/Products.css'

export default function ProductsPage() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.includes(q)),
    )
  }, [query])

  return (
    <section className="section products" id="products">
      <div className="container">
        <div className="products-head">
          <span className="eyebrow">Full catalog</span>
          <h2>What we stock.</h2>
        </div>

        <div className="products-search">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search — try “pipe” or “cement”"
            aria-label="Search products"
          />
        </div>

        {results.length === 0 ? (
          <p className="products-empty">
            No matches for "{query}" — call {' '}
            <a href="tel:+919800148407">98001 48407</a> and we'll tell you if we have it.
          </p>
        ) : (
          <div className="products-grid products-grid--catalog">
            {results.map((product) => (
              <div key={product.id} className="product-card product-card--catalog">
                <div className="product-card-image">
                  <ProductIcon icon={product.icon} />
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
