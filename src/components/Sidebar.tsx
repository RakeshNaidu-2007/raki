import { Link } from 'react-router-dom'
import { LayoutDashboard, Users, Package, BarChart3, Settings } from 'lucide-react'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <LayoutDashboard size={28} />
        <span>AdminHub</span>
      </div>
      
      <nav className="nav-menu">
        <Link to="/" className="nav-item">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        
        <Link to="/users" className="nav-item">
          <Users size={20} />
          <span>Users</span>
        </Link>
        
        <Link to="/products" className="nav-item">
          <Package size={20} />
          <span>Products</span>
        </Link>
        
        <Link to="/analytics" className="nav-item">
          <BarChart3 size={20} />
          <span>Analytics</span>
        </Link>
        
        <Link to="/settings" className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <img src="https://via.placeholder.com/40" alt="Profile" />
          <div>
            <p>Admin User</p>
            <small>admin@example.com</small>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
