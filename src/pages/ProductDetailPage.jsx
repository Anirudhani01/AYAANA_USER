import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'
import LoadingSpinner from '../components/LoadingSpinner'

const ProductDetailPage = () => {
  const { id } = useParams()
  const { fetchProductById } = useProducts()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true)
        const productData = await fetchProductById(id)
        setProduct(productData)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id, fetchProductById])

  if (loading) {
    return <LoadingSpinner />
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-xl mb-4">
          {error || 'Product not found'}
        </div>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <Link 
          to="/" 
          className="text-primary-600 hover:text-primary-700 font-medium flex items-center"
        >
          ← Back to Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {product.image ? (
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold text-primary-600">
              ${product.price}
            </p>
          </div>

          {product.description && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {product.category && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Category
              </h3>
              <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>
            </div>
          )}

          {product.size && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Size
              </h3>
              <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                {product.size}
              </span>
            </div>
          )}

          {product.color && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Color
              </h3>
              <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                {product.color}
              </span>
            </div>
          )}

          {product.stock !== undefined && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Availability
              </h3>
              <span className={`inline-block px-3 py-1 rounded-full text-sm ${
                product.stock > 0 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
