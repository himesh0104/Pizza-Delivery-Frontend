import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>PizzaHut India</h3>
            <p>Order your favorite pizza online. Customize with fresh ingredients. All prices in INR. Fast delivery.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><a href="/#menu">Menu</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@pizzahut.co.in</p>
            <p>Phone: 1800-202-2020</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 PizzaHut India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
