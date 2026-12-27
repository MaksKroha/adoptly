import { Link } from 'react-router-dom'
import Card from '../../Card/Card.jsx'
import Checkbox from '../../Checkbox/Checkbox.jsx'
import Tag from '../../Tag/Tag.jsx'
import './PetCard.css'

// children: extra content above the compare box, e.g. MatchDetails in matching results
export default function PetCard({
  image,
  name,
  status,
  statusTone,
  meta,
  description,
  to,
  compared,
  onCompare,
  compareDisabled,
  children,
}) {
  return (
    <Card flush className="pet-card">
      <img className="pet-card-image" src={image} alt={`Ilustracja ${name}`} />
      <div className="pet-card-body">
        <div className="pet-card-head">
          <h3>{to ? <Link className="pet-card-link" to={to}>{name}</Link> : name}</h3>
          <Tag tone={statusTone}>{status}</Tag>
        </div>
        <p>{meta}</p>
        {description && <p>{description}</p>}
        {children}
        <div className="pet-card-compare">
          <Checkbox label="Porównaj" checked={compared} onChange={onCompare} disabled={compareDisabled} />
        </div>
      </div>
    </Card>
  )
}