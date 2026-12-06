import './AnimalBox.css'

export default function AnimalBox({ image, name, note, label = 'Zwierzę' }) {
  return (
    <div className="animal-box">
      <img src={image} alt="" />
      <div>
        <small>{label}</small>
        <strong>{name}</strong>
        {note && <p>{note}</p>}
      </div>
    </div>
  )
}
