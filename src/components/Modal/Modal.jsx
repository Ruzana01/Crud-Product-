import './Modal.css';

const Modal = ({ card, onClose }) => {
  if (!card) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={card.image} alt={card.title} />
        <h3>{card.title}</h3>
        <p>{card.detail}</p>
        {/* <button className="btn" onClick={onClose}>Закрыть</button> */}
      </div>
    </div>
  );
};

export default Modal;