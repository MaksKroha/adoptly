import './Card.css'

// flush: no padding, for cards that start with a full-width image
export default function Card({ flush, className, ...props }) {
  const classes = ['card', flush && 'card-flush', className].filter(Boolean).join(' ')
  return <div className={classes} {...props} />
}
