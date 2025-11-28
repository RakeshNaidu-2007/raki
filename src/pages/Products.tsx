import { useState } from 'react'
import { Trash2, Edit2, Plus, Search, Eye } from 'lucide-react'
import './Products.css'

interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  status: string
}

const sampleProducts: Product[] = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299, stock: 45, status: 'Active' },
  { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: 29, stock: 120, status: 'Active' },
  { id: 3, name: 'USB-C Cable', category: 'Accessories', price: 15, stock: 0, status: 'Out of Stock' },
  { id: 4, name: 'Monitor 4K', category: 'Electronics', price: 499, stock: 25, status: 'Active' },
  { id: 5, name: 'Mechanical Keyboard', category: 'Accessories', price: 149, stock: 60, status: 'Active' },
]

function Products() {
  const [products, setProducts] = useState<Product[]>(sampleProducts)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDelete = (id: number) => {
    setProducts(products.filter(product => product.id !== id))
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <div>
          <h1>Products Management</h1>
          <p>Manage your product inventory</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={20} />
          Add New Product
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search by name or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={`https://via.placeholder.com/200?text=${product.name}`} alt={product.name} />
              <div className="product-actions">
                <button className="action-btn view" title="View">
                  <Eye size={18} />
                </button>
                <button className="action-btn edit" title="Edit">
                  <Edit2 size={18} />
                </button>
                <button
                  className="action-btn delete"
                  title="Delete"
                  onClick={() => handleDelete(product.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <div className="product-details">
                <span className="price">${product.price}</span>
                <span className={`status ${product.status === 'Active' ? 'active' : 'inactive'}`}>
                  {product.status}
                </span>
              </div>
              <div className="stock-info">
                <span>Stock: {product.stock}</span>
                <div className="stock-bar">
                  <div className="stock-fill" style={{ width: `${Math.min(product.stock / 2, 100)}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
