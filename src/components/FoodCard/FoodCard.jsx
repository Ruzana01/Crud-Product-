import './FoodCard.css';

const FoodCard = ({ card, onClick }) => {
  return (
    <div 
      className="food-list__card"
      onClick={() => onClick(card)}
    >
      <img src={card.image} alt={card.title} className="food-list__img" />
      <div className="food-list__text-wrapper">
        <h4 className="food-list__title">{card.title}</h4>
        <p className="food-list__desc">{card.desc}</p>
      </div>
    </div>
  );
};

export default FoodCard;