import './Modal.css';

const Modal = ({ card, onClose }) => {
  if (!card) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={card.image} alt={card.title} />
        <h3>{card.title}</h3>
        <p>{card.detail}</p>
      </div>
    </div>
  );
};

export default Modal;