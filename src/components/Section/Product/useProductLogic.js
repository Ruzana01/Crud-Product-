import { useState } from 'react';

export const useProductLogic = () => {
  const [products, setProducts] = useState([
    { 
      id: 1, 
      name: "Dairy Queen", 
      price: 4, 
      desc: "Dairy Queen is one of the biggest fast-food.",
      inCart: false,
      quantity: 0,
      class: "card-queen"
    },
    { 
      id: 2, 
      name: "Pizza Hut", 
      price: 3, 
      desc: "Although the Pizza Hut Menu Prices.",
      inCart: false,
      quantity: 0,
      class: "card-hut"
    },
    { 
      id: 3, 
      name: "Burger King", 
      price: 4, 
      desc: "Together with McDonald's, Burger King.",
      inCart: false,
      quantity: 0,
      class: "card-king"
    },
    { 
      id: 4, 
      name: "Papa John's", 
      price: 4, 
      desc: "Papa John's is one of the most popular fast-food.",
      inCart: false,
      quantity: 0,
      class: "card-papa"
    }
  ]);

  const [orders, setOrders] = useState([]);

  // 1. Добавить в корзину
  const addToCart = (productId) => {
    setProducts(prev => 
      prev.map(product => 
        product.id === productId 
          ? { ...product, inCart: true, quantity: 1 }
          : product
      )
    );
  };

  // 2. Удалить из корзины
  const removeFromCart = (productId) => {
    setProducts(prev => 
      prev.map(product => 
        product.id === productId 
          ? { ...product, inCart: false, quantity: 0 }
          : product
      )
    );
  };

  // 3. Изменить количество
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setProducts(prev => 
      prev.map(product => 
        product.id === productId 
          ? { ...product, quantity: newQuantity }
          : product
      )
    );
  };

  // 4. Создать заказ
  const createOrder = () => {
    const cartItems = products.filter(p => p.inCart);
    
    if (cartItems.length === 0) {
      alert("Корзина пуста! Добавьте товары.");
      return;
    }
    
    // Считаем сколько штук всего
    const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    
    // Создаём заказ
    const newOrder = {
      id: Date.now(),
      items: cartItems.map(item => item.name),
      quantity: cartItems.map(item => item.quantity),
      totalItems: totalItemsCount
    };
    
    // Добавляем заказ
    setOrders(prev => [...prev, newOrder]);
    
    // Очищаем корзину
    setProducts(prev => prev.map(p => ({ ...p, inCart: false, quantity: 0 })));
    
    alert(`✅ Заказ создан! Товаров: ${totalItemsCount} шт.`);
  };

  // 5. Удалить заказ
  const deleteOrder = (orderId) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
  };

  // Считаем сколько товаров в корзине
  const cartItems = products.filter(p => p.inCart);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    products,
    orders,
    addToCart,
    removeFromCart,
    updateQuantity,
    createOrder,
    deleteOrder,
    totalItems
  };
};