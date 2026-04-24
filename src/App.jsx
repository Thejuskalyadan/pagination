import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const dataPerPage = 10
  const url = 'https://dummyjson.com/products?limit=100'

  const [products, setProducts] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true)
        setError('')

        const response = await fetch(url)
        if (!response.ok) {
          throw new Error('Failed to fetch data from the API.')
        }

        const data = await response.json()
        setProducts(data.products ?? [])
      } catch (err) {
        setError(err.message || 'Something went wrong while fetching data.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const totalPages = Math.ceil(products.length / dataPerPage)
  const startIndex = (currentPage - 1) * dataPerPage
  const currentProducts = products.slice(startIndex, startIndex + dataPerPage)

  return (
    <main className="app-shell">
      <section className="app-card">
        <p className="eyebrow">API Pagination Demo</p>
        <h1>Products from the URL</h1>
        <p className="subtitle">
          Data is fetched from <code>{url}</code> and shown below.
        </p>

        <div className="status-row">
          <span>Total Products: {products.length}</span>
          <span>
            Page {currentPage} of {totalPages || 1}
          </span>
        </div>

        {isLoading && <p className="message">Loading products...</p>}
        {error && <p className="message error">{error}</p>}

        {!isLoading && !error && (
          <>
            <div className="product-grid">
              {currentProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <img
                    className="product-image"
                    src={product.thumbnail}
                    alt={product.title}
                  />
                  <div className="product-content">
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <div className="product-meta">
                      <span>${product.price}</span>
                      <span>{product.category}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="pagination">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, index) => {
                const page = index + 1

                return (
                  <button
                    type="button"
                    key={page}
                    className={page === currentPage ? 'active' : ''}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                )
              })}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default App
