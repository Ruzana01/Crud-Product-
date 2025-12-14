const CartPanel = ({ totalItems, onCreateOrder }) => {
  return (
    <div className="cart-panel">
      <div className="container">
        <div className="cart-info">
          <h3>🛒 Корзина</h3>
          <div className="cart-stats">
            <p>Товаров в корзине: <span className="highlight">{totalItems} шт.</span></p>
          </div>
          <button 
            className="btn btn-small create-order-btn"
            onClick={onCreateOrder}
            disabled={totalItems === 0}
          >
            Создать заказ
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPanel;