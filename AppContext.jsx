import React, { createContext, useContext, useReducer, useEffect, useMemo } from 'react';

const AppContext = createContext();

const initialState = {
  user: JSON.parse(localStorage.getItem('drip_user')) || null,
  users: JSON.parse(localStorage.getItem('drip_users')) || [],
  cart: JSON.parse(localStorage.getItem('drip_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('drip_wishlist')) || [],
  orders: JSON.parse(localStorage.getItem('drip_orders')) || [],
  notification: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN': {
      const users = state.users;
      const found = users.find(u => u.email === action.payload.email && u.password === action.payload.password);
      if (!found) return { ...state, notification: { type: 'error', msg: 'Invalid email or password' } };
      const userOrders = state.orders.filter(o => o.userId === found.id);
      return { ...state, user: found, orders: userOrders.length ? state.orders : state.orders, notification: { type: 'success', msg: `Welcome back, ${found.name}! 🔥` } };
    }
    case 'SIGNUP': {
      const exists = state.users.find(u => u.email === action.payload.email);
      if (exists) return { ...state, notification: { type: 'error', msg: 'Email already exists bestie' } };
      const newUser = { ...action.payload, id: Date.now() };
      const newUsers = [...state.users, newUser];
      return { ...state, users: newUsers, user: newUser, notification: { type: 'success', msg: `You're in, ${newUser.name}! Welcome to DRIP 🎉` } };
    }
    case 'LOGOUT':
      return { ...state, user: null, cart: [], notification: { type: 'info', msg: 'See you soon! 👋' } };
    case 'ADD_TO_CART': {
      const { product, size, color, quantity = 1 } = action.payload;
      const key = `${product.id}-${size}-${color}`;
      const exists = state.cart.find(i => i.key === key);
      let newCart;
      if (exists) {
        newCart = state.cart.map(i => i.key === key ? { ...i, quantity: i.quantity + quantity } : i);
      } else {
        newCart = [...state.cart, { ...product, size, color, quantity, key }];
      }
      return { ...state, cart: newCart, notification: { type: 'success', msg: 'Added to cart 🛒' } };
    }
    case 'REMOVE_FROM_CART': {
      const newCart = state.cart.filter(i => i.key !== action.payload);
      return { ...state, cart: newCart, notification: { type: 'info', msg: 'Removed from cart' } };
    }
    case 'UPDATE_CART_QTY': {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, cart: state.cart.filter(i => i.key !== key) };
      }
      return { ...state, cart: state.cart.map(i => i.key === key ? { ...i, quantity } : i) };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const id = action.payload;
      const inList = state.wishlist.includes(id);
      return {
        ...state,
        wishlist: inList ? state.wishlist.filter(i => i !== id) : [...state.wishlist, id],
        notification: { type: inList ? 'info' : 'success', msg: inList ? 'Removed from wishlist' : 'Saved to wishlist 💜' }
      };
    }
    case 'PLACE_ORDER': {
      const order = {
        id: `DRP${Date.now()}`,
        userId: state.user?.id,
        items: state.cart,
        total: action.payload.total,
        address: action.payload.address,
        payment: action.payload.payment,
        status: 'confirmed',
        placedAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        timeline: [
          { step: 'Order Confirmed', done: true, time: new Date().toISOString() },
          { step: 'Processing', done: false },
          { step: 'Shipped', done: false },
          { step: 'Out for Delivery', done: false },
          { step: 'Delivered', done: false },
        ]
      };
      return { ...state, orders: [...state.orders, order], cart: [], notification: { type: 'success', msg: 'Order placed! You\'re gonna look amazing 🎉' } };
    }
    case 'CLEAR_NOTIFICATION':
      return { ...state, notification: null };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('drip_user', JSON.stringify(state.user));
    localStorage.setItem('drip_users', JSON.stringify(state.users));
    localStorage.setItem('drip_cart', JSON.stringify(state.cart));
    localStorage.setItem('drip_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('drip_orders', JSON.stringify(state.orders));
  }, [state.user, state.users, state.cart, state.wishlist, state.orders]);

  useEffect(() => {
    if (state.notification) {
      const t = setTimeout(() => dispatch({ type: 'CLEAR_NOTIFICATION' }), 3000);
      return () => clearTimeout(t);
    }
  }, [state.notification]);

  const cartCount = useMemo(() => 
    state.cart.reduce((s, i) => s + i.quantity, 0),
    [state.cart]
  );

  const cartTotal = useMemo(() => 
    state.cart.reduce((s, i) => s + i.price * i.quantity, 0),
    [state.cart]
  );

  const userOrders = useMemo(() => 
    state.orders.filter(o => o.userId === state.user?.id),
    [state.orders, state.user]
  );

  return (
    <AppContext.Provider value={{ state, dispatch, cartCount, cartTotal, userOrders }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
