import React, { useState } from 'react';
import './style.css';

function App() {
  const [selectedCard, setSelectedCard] = useState(null);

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
    <div className="App">
      {/* HEADER */}
      <header className="header">
        <div className="container">
          <img src="/images/icons/logo.png" alt="Логотип" className="header__logo" />
          <nav className="header__nav">
            <ul className="header__list">
              <li><a className="active" href="#!">HOME</a></li>
              <li><a href="#!">PAGES</a></li>
              <li><a href="#!">OUR OFFER</a></li>
              <li><a href="#!">PRICING</a></li>
              <li><a href="#!">SHOP</a></li>
            </ul>
          </nav>
          <a href="#!" className="btn">Order now</a>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main">
        {/* WELCOME SECTION */}
        <section className="welcome">
          <div className="container">
            <div className="welcome__text">
              <h4 className="welcome__subtitle">FAST FOOD BURGERS</h4>
              <h1 className="welcome__title">The fastest food, for instant hunger.</h1>
              <p className="welcome__desc">Some food has looked so awful that it's looked like something that the dog's brought home, yet after one mouthful I've been left eating my thoughts, my words & my food and gone back for seconds.</p>
              <a href="#!" className="btn">Order now</a>
            </div>
          </div>
        </section>

        {/* FOOD LIST SECTION - ТЕПЕРЬ НА REACT */}
        <section className="food-list">
          <div className="container">

            {foodCardsData.map(card => (
              <div 
                key={card.id} 
                className="food-list__card"
                onClick={() => setSelectedCard(card)}
                style={{ cursor: 'pointer' }}
              >
                <img src={card.image} alt={card.title} className="food-list__img" />
                <div className="food-list__text-wrapper">
                  <h4 className="food-list__title">{card.title}</h4>
                  <p className="food-list__desc">{card.desc}</p>
                </div>
              </div>
            ))}

            
          </div>
        </section>

        {/* Остальные секции остаются как в твоём HTML */}
        <section className="order">
          <div className="container">
            <img src="/images/burger.png" alt="" className="order__img" />
            <div className="order__text">
              <h3 className="order__title">Burger King</h3>
              <p className="order__desc">Together with McDonald's, Burger King has grown to become synonymous with burgers in the US.</p>
              <span className="order__price">$6</span>
              <span className="order__price order__price--old">$8</span>
              <a href="#!" className="btn">Order now</a>
            </div>
          </div>
        </section>

        <section className="product">
          <div className="container">
            <div className="product__card card-queen">
              <h4 className="product__title">Dairy Queen</h4>
              <p className="product__desc">Dairy Queen is one of the biggest fast-food.</p>
              <span className="product__price">$4</span>
              <span className="product__price product__price--old">$6</span>
              <a href="#!" className="btn btn--small">Order now</a>
            </div>
            <div className="product__card card-hut">
              <h4 className="product__title">Pizza Hut</h4>
              <p className="product__desc">Although the Pizza Hut Menu Prices.</p>
              <span className="product__price">$3</span>
              <span className="product__price product__price--old">$7</span>
              <a href="#!" className="btn btn--small">Order now</a>
            </div>
            <div className="product__card card-king">
              <h4 className="product__title">Burger King</h4>
              <p className="product__desc">Together with McDonald's, Burger King.</p>
              <span className="product__price">$4</span>
              <span className="product__price product__price--old">$6</span>
              <a href="#!" className="btn btn--small">Order now</a>
            </div>
            <div className="product__card card-papa">
              <h4 className="product__title">Papa John's</h4>
              <p className="product__desc">Papa John's is one of the most popular fast-food.</p>
              <span className="product__price">$4</span>
              <span className="product__price product__price--old">$6</span>
              <a href="#!" className="btn btn--small">Order now</a>
            </div>
          </div>
        </section>

        <div className="feedback">
          <div className="container">
            <img src="/images/feedback.png" alt="" className="feedback__img" />
            <blockquote className="feedback__text">
              <p className="feedback__desc">Thanks a lot for the prompt service. Really appreciate. Excellence taste in Every Bite.Add a joy of best Taste. Foodie Moments.</p>
              <cite className="feedback__author">Adele A. McNeill</cite>
              <span className="feedback__subauthor">AMIRICAN</span>
            </blockquote>
          </div>
        </div>

        <div className="download">
          <div className="container">
            <p className="download__title">Download Our Menu</p>
            <a href="/images/burger.png" className="btn" download>DOWNLOAD</a>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer__contacts">
            <img src="/images/icons/logo.png" alt="Логотип" className="footer__logo" />
            <a className="footer__link footer__link-mail" href="mailto:fastfood_usa@gmail.com">fastfood_usa@gmail.com</a>
            <a href="#!" className="footer__link footer__link-web">www.fastfood_usa.com</a>
          </div>
          <nav className="footer__nav">
            <ul className="footer__list">
              <li className="footer__list-title footer__menu">
                <a className="footer__title" href="#!">Our menu</a>
                <ul className="footer__inner-list">
                  <li className="footer__list-item"><a href="#!">Breakfast</a></li>
                  <li className="footer__list-item"><a href="#!">Lunce</a></li>
                  <li className="footer__list-item"><a href="#!">Dinner</a></li>
                </ul>
              </li>
              <li className="footer__list-title footer__info">
                <a className="footer__title" href="#!">Information</a>
                <ul className="footer__inner-list">
                  <li className="footer__list-item"><a href="#!">About us</a></li>
                  <li className="footer__list-item"><a href="#!">Testimonial</a></li>
                  <li className="footer__list-item"><a href="#!">Event</a></li>
                </ul>
              </li>
              <li className="footer__list-title footer__links">
                <a className="footer__title" href="#!">Useful Links</a>
                <ul className="footer__inner-list">
                  <li className="footer__list-item"><a href="#!">Services</a></li>
                  <li className="footer__list-item"><a href="#!">Support</a></li>
                  <li className="footer__list-item"><a href="#!">Conditions</a></li>
                </ul>
              </li>
            </ul>
          </nav>
          <div className="footer__socials">
            <p className="footer__title">Social Handles</p>
            <div className="footer__socials-icons">
              <a className="footer__socials-link" href="#!"><img src="/images/icons/socials/facebook.png" alt="" /></a>
              <a className="footer__socials-link" href="#!"><img src="/images/icons/socials/twitter.png" alt="" /></a>
              <a className="footer__socials-link" href="#!"><img src="/images/icons/socials/instagram.png" alt="" /></a>
              <a className="footer__socials-link" href="#!"><img src="/images/icons/socials/linkedin.png" alt="" /></a>
            </div>
          </div>
        </div>
      </footer>

      {/* MODAL WINDOW */}
      {selectedCard && (
        <div className="modal-overlay" onClick={() => setSelectedCard(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCard(null)}>×</button>
            <img src={selectedCard.image} alt={selectedCard.title} />
            <h3>{selectedCard.title}</h3>
            <p>{selectedCard.detail}</p>
            {/* <button className="btn" onClick={() => setSelectedCard(null)}>Закрыть</button> */}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;