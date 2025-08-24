import { createContext, useContext, useState, useEffect } from 'react'

const ProductContext = createContext()

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_BASE_URL = 'http://localhost:8000'

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/api/products`)
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      const data = await response.json()
      setProducts(data)
      setError(null)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchProductById = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/products/${id}`)
      if (!response.ok) {
        throw new Error('Product not found')
      }
      const data = await response.json()
      return data
    } catch (err) {
      console.error('Error fetching product:', err)
      throw err
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const value = {
    products,
    loading,
    error,
    fetchProducts,
    fetchProductById
  }

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}
