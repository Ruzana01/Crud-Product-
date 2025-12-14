const ProductCard = ({ product, onAddToCart, onRemoveFromCart, onUpdateQuantity }) => {
  return (
    <div className={`product__card ${product.class}`}>
      <h4 className="product__title">{product.name}</h4>
      <p className="product__desc">{product.desc}</p>
      <span className="product__price">${product.price}</span>
      <span className="product__price product__price--old">${product.price + 2}</span>
      
      {product.inCart ? (
        <div className="product-cart-controls centered">
          <div className="quantity-control centered">
            <button onClick={() => onUpdateQuantity(product.id, product.quantity - 1)}>-</button>
            <span>{product.quantity} шт.</span>
            <button onClick={() => onUpdateQuantity(product.id, product.quantity + 1)}>+</button>
          </div>
          <button className="btn btn-remove centered" onClick={() => onRemoveFromCart(product.id)}>
            Удалить
          </button>
        </div>
      ) : (
        <button className="btn centered" onClick={() => onAddToCart(product.id)}>
          В корзину
        </button>
      )}
    </div>
  );
};

export default ProductCard;