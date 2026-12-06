import './Tag.css'

// tone: mint | peach | gray | alert
export default function Tag({ tone = 'mint', children }) {
  return <span className={`tag tag-${tone}`}>{children}</span>
}
