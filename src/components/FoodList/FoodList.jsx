import FoodCard from '../FoodCard/FoodCard';
import './FoodList.css';

const FoodList = ({ onCardClick }) => {
  const foodCardsData = [
    {
      id: 1,
      title: "Chicken Paella",
      desc: "We just don't make and sell food. Good food warms.",
      image: "/images/food-list-1.jpg",
      detail: "Chicken Paella - это традиционное испанское блюдо с курицей, рисом, шафраном и овощами. Приготовлено по оригинальному рецепту."
    },
    {
      id: 2,
      title: "Taco Del Mar",
      desc: "Taco Del Mar brings the best out of Mexican cuisine with fresh.",
      image: "/images/food-list-2.jpg",
      detail: "Taco Del Mar - свежие такос с морепродуктами, авокадо и специальным соусом. Идеально для любителей мексиканской кухни."
    },
    {
      id: 3,
      title: "Bon Au Pain",
      desc: "Bon Au Pain is a pioneer in the healthy fast food scene.",
      image: "/images/food-list-3.jpg",
      detail: "Bon Au Pain - здоровая выпечка и сэндвичи из натуральных ингредиентов. Без консервантов и искусственных добавок."
    },
    {
      id: 4,
      title: "Pizza Hut",
      desc: "Although the Pizza Hut Menu Prices have tumbled over the years.",
      image: "/images/food-list-4.jpg",
      detail: "Pizza Hut - знаменитая пицца с хрустящим тестом и обильной начинкой. Более 50 лет совершенствуем наши рецепты."
    }
  ];

  return (
    <section className="food-list">
      <div className="container">
        {foodCardsData.map(card => (
          <FoodCard 
            key={card.id} 
            card={card}
            onClick={onCardClick}
          />
        ))}
      </div>
    </section>
  );
};

export default FoodList;