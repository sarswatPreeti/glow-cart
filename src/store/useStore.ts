import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface Store {
  // Auth state
  user: User | null;
  isAuthenticated: boolean;
  
  // Products state
  products: Product[];
  filteredProducts: Product[];
  searchQuery: string;
  isLoading: boolean;
  
  // Cart state
  cart: CartItem[];
  wishlist: Product[];
  
  // Actions
  login: (user: User) => void;
  logout: () => void;
  register: (user: Omit<User, 'id'>) => void;
  
  // Product actions
  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  searchProducts: (query: string) => void;
  
  // Cart actions
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  
  // Wishlist actions
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      products: [],
      filteredProducts: [],
      searchQuery: '',
      isLoading: false,
      cart: [],
      wishlist: [],
      
      // Auth actions
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false, cart: [], wishlist: [] }),
      register: (userData) => {
        const user = { ...userData, id: Date.now().toString() };
        set({ user, isAuthenticated: true });
      },
      
      // Product actions
      setProducts: (products) => set({ products, filteredProducts: products }),
      setLoading: (isLoading) => set({ isLoading }),
      searchProducts: (query) => {
        const { products } = get();
        const filteredProducts = query
          ? products.filter(product =>
              product.title.toLowerCase().includes(query.toLowerCase()) ||
              product.description.toLowerCase().includes(query.toLowerCase())
            )
          : products;
        set({ searchQuery: query, filteredProducts });
      },
      
      // Cart actions
      addToCart: (product) => {
        const { cart } = get();
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({ cart: [...cart, { ...product, quantity: 1 }] });
        }
      },
      
      removeFromCart: (productId) => {
        const { cart } = get();
        set({ cart: cart.filter(item => item.id !== productId) });
      },
      
      updateCartQuantity: (productId, quantity) => {
        const { cart } = get();
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set({
          cart: cart.map(item =>
            item.id === productId ? { ...item, quantity } : item
          )
        });
      },
      
      clearCart: () => set({ cart: [] }),
      
      // Wishlist actions
      addToWishlist: (product) => {
        const { wishlist } = get();
        if (!wishlist.find(item => item.id === product.id)) {
          set({ wishlist: [...wishlist, product] });
        }
      },
      
      removeFromWishlist: (productId) => {
        const { wishlist } = get();
        set({ wishlist: wishlist.filter(item => item.id !== productId) });
      },
      
      isInWishlist: (productId) => {
        const { wishlist } = get();
        return wishlist.some(item => item.id === productId);
      },
    }),
    {
      name: 'glowcart-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    }
  )
);