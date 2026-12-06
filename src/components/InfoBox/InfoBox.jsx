import './InfoBox.css'

// tone: mint | peach
export default function InfoBox({ title, tone = 'mint', children }) {
  return (
    <div className={`info-box info-box-${tone}`}>
      {title && <h3>{title}</h3>}
      {children}
    </div>
  )
}
