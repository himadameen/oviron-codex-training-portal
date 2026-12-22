export function addItem(cart, product) {
    return cart.some(item => item.id === product.id)
      ? changeQuantity(cart, product.id, 1)
      : [...cart, { ...product, quantity: 1 }];
  }
  
  export function changeQuantity(cart, productId, change) {
    return cart.map(item => item.id === productId && item.quantity + change >= 1
      ? { ...item, quantity: item.quantity + change }
      : item);
  }
  
  export function removeItem(cart, productId) {
    return cart.filter(item => item.id !== productId);
  }
  
  // Reducers only calculate the next state. They do not mutate the old cart or run side effects.
  export function cartReducer(cart, action) {
    switch (action.type) {
      case 'ADD_ITEM':
        return addItem(cart, action.product);
      case 'INCREASE_QUANTITY':
        return changeQuantity(cart, action.productId, 1);
      case 'DECREASE_QUANTITY':
        return changeQuantity(cart, action.productId, -1);
      case 'REMOVE_ITEM':
        return removeItem(cart, action.productId);
      case 'CLEAR_CART':
        return [];
      default:
        return cart;
    }
  }