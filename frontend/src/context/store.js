import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      // Auth state
      token: null,
      user: null,
      isAuthenticated: false,

      setAuth: (token, user) =>
        set({
          token,
          user,
          isAuthenticated: !!token,
        }),

      logout: () =>
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        }),

      // Cart state
      cart: [],

      addToCart: (product, quantity, size, color) =>
        set((state) => {
          const existingItem = state.cart.find(
            (item) =>
              item.product._id === product._id &&
              item.size === size &&
              item.color === color
          );

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.product._id === product._id &&
                item.size === size &&
                item.color === color
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          return {
            cart: [...state.cart, { product, quantity, size, color }],
          };
        }),

      removeFromCart: (productId, size, color) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) =>
              !(
                item.product._id === productId &&
                item.size === size &&
                item.color === color
              )
          ),
        })),

      updateCartItem: (productId, quantity, size, color) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product._id === productId &&
            item.size === size &&
            item.color === color
              ? { ...item, quantity }
              : item
          ),
        })),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "abaya-store",
    }
  )
);
