import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatINR } from '../utils/currency'
import './PizzaCard.css'

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'

function PizzaCard({ pizza }) {
  const { _id, name, description, basePrice, imageUrl, category } = pizza
  const [imgError, setImgError] = useState(false)
  const src = imgError || !imageUrl ? FALLBACK_IMAGE : imageUrl

  return (
    <div className="pizza-card">
      <div className="pizza-image-container">
        <img
          src={src}
          alt={name}
          className="pizza-image"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        <span className="pizza-category">{category?.replace('-', ' ')}</span>
      </div>
      <div className="pizza-info">
        <h3 className="pizza-name">{name}</h3>
        <p className="pizza-description">{description}</p>
        <div className="pizza-footer">
          <span className="pizza-price">From {formatINR(basePrice)}</span>
          <Link to={`/pizza/${_id}`} className="btn btn-primary btn-small">
            Customize
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PizzaCard
