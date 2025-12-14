const OrdersHistory = ({ orders, onDeleteOrder }) => {
  return (
    <div className="orders-history">
      <div className="container">
        <h3 className="orders-title">📋 Мои заказы</h3>
        
        {orders.length === 0 ? (
          <p className="no-orders">Заказов пока нет</p>
        ) : (
          <div className="orders-grid">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <span className="item-name">{item}</span>
                      <span className="item-quantity">{order.quantity[index]} шт.</span>
                    </div>
                  ))}
                </div>
                
                <div className="order-footer">
                  <div className="order-total">
                    Всего товаров: <span>{order.totalItems} шт.</span>
                  </div>
                  <button 
                    className="btn-delete-order"
                    onClick={() => onDeleteOrder(order.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersHistory;