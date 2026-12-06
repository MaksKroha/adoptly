import Button from '../../Button/Button.jsx'
import Card from '../../Card/Card.jsx'
import Tag from '../../Tag/Tag.jsx'
import FundraiserProgress from '../FundraiserProgress/FundraiserProgress.jsx'
import './FundraiserCard.css'

export default function FundraiserCard({ image, tag, tagTone, title, description, collected, goal, to }) {
  return (
    <Card flush className="fundraiser-card">
      <img className="fundraiser-card-image" src={image} alt="" />
      <div className="fundraiser-card-body">
        <Tag tone={tagTone}>{tag}</Tag>
        <h3>{title}</h3>
        <p>{description}</p>
        <FundraiserProgress collected={collected} goal={goal} />
        <Button to={to} full>
          Zobacz zbiórkę
        </Button>
      </div>
    </Card>
  )
}
