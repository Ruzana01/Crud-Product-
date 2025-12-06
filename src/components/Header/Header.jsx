import './Header.css';

const Header = () => {
  return (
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
  );
};

export default Header;