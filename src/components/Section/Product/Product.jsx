import { useProductLogic } from './useProductLogic';
import ProductCard from './ProductCard';
import CartPanel from './CartPanel';
import OrdersHistory from './OrdersHistory';
import './Product.css';

const Product = () => {
  const {
    products,
    orders,
    addToCart,
    removeFromCart,
    updateQuantity,
    createOrder,
    updateOrder,
    deleteOrder,
    totalItems,
    totalPrice
  } = useProductLogic();

  return (
    <section className="product">
      {/* Карточки товаров */}
      <div className="container">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
        ))}
      </div>

      {/* Корзина */}
      <CartPanel
        totalItems={totalItems}
        totalPrice={totalPrice}
        onCreateOrder={createOrder}
      />

      {/* История заказов */}
      <OrdersHistory
        orders={orders}
        onUpdateOrder={updateOrder}
        onDeleteOrder={deleteOrder}
      />
    </section>
  );
};

export default Product;