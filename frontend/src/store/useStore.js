import { create } from "zustand";

const useStore = create((set) => ({
  user: null,
  cart: [],
  setUser: (user) => set({ user }),
  addToCart: (product) => set((state) => {
    const existing = state.cart.find(item => item._id === product._id);
    if (existing) {
      return { cart: state.cart.map(item => item._id === product._id ? { ...item, qty: item.qty + 1 } : item) };
    }
    return { cart: [...state.cart, { ...product, qty: 1 }] };
  }),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item._id !== productId)
  })),
  clearCart: () => set({ cart: [] })
}));

export default useStore;
