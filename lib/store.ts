import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, CartItem, Order, Address, Product, StoreProfile, OrderStatus, Category, UserStatus } from '../types';
import { PRODUCTS, CATEGORIES as MOCK_CATEGORIES } from '../data/mockData';

// --- Auth Store ---
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  addAddress: (address: Address) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (data) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        })),
      addAddress: (address) =>
        set((state) => {
          if (!state.user) return {};
          const addresses = state.user.addresses || [];
          const newAddress = { ...address, isDefault: addresses.length === 0 || address.isDefault };
          const updatedAddresses = newAddress.isDefault
            ? addresses.map(a => ({ ...a, isDefault: false })).concat(newAddress)
            : [...addresses, newAddress];
          return { user: { ...state.user, addresses: updatedAddresses } };
        }),
      removeAddress: (addressId) =>
        set((state) => {
          if (!state.user) return {};
          return {
            user: {
              ...state.user,
              addresses: state.user.addresses.filter((a) => a.id !== addressId),
            },
          };
        }),
      setDefaultAddress: (addressId) =>
        set((state) => {
          if (!state.user) return {};
          return {
            user: {
              ...state.user,
              addresses: state.user.addresses.map((a) => ({
                ...a,
                isDefault: a.id === addressId,
              })),
            },
          };
        }),
    }),
    {
      name: 'mercado360-auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// --- Product Store (Global) ---
interface ProductState {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getSellerProducts: (sellerId: string) => Product[];
}

const initialProducts = PRODUCTS.map(p => ({
  ...p,
  active: true,
  status: 'published' as const
}));

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: initialProducts,
      addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id, data) => set((state) => ({
        products: state.products.map(p => p.id === id ? { ...p, ...data } : p)
      })),
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),
      getSellerProducts: (sellerId) => get().products.filter(p => p.sellerId === sellerId),
    }),
    {
      name: 'mercado360-products-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// --- Seller Store ---
interface SellerState {
  storeProfile: StoreProfile | null;
  updateStoreProfile: (data: Partial<StoreProfile>) => void;
}

export const useSellerStore = create<SellerState>()(
  persist(
    (set) => ({
      storeProfile: {
        id: 's1', // Default mock seller ID
        name: 'Minha Loja Premium',
        description: 'Os melhores produtos selecionados para você.',
        policies: 'Enviamos em até 24h úteis. Garantia de 30 dias.'
      },
      updateStoreProfile: (data) => set((state) => ({
        storeProfile: state.storeProfile ? { ...state.storeProfile, ...data } : null
      })),
    }),
    {
      name: 'mercado360-seller-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// --- Admin Store (New) ---
interface AdminState {
  categories: Category[];
  users: User[]; // Mock database of all users
  addCategory: (cat: Category) => void;
  updateCategory: (id: string, data: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  updateUserStatus: (id: string, status: UserStatus) => void;
}

// Initial mock users for admin management
const initialUsers: User[] = [
  { id: 'u1', name: 'Comprador Demo', email: 'buyer@demo.com', role: 'buyer', status: 'active', addresses: [] },
  { id: 's1', name: 'MercadoStore Official', email: 'seller@mercado360.com', role: 'seller', status: 'active', addresses: [], storeName: 'MercadoStore' },
  { id: 's2', name: 'Tech World', email: 'contact@techworld.com', role: 'seller', status: 'active', addresses: [], storeName: 'Tech World' },
  { id: 's3', name: 'Fashion Hub', email: 'sales@fashionhub.com', role: 'seller', status: 'pending', addresses: [], storeName: 'Fashion Hub' },
  { id: 'a1', name: 'Admin User', email: 'admin@mercado360.com', role: 'admin', status: 'active', addresses: [] },
];

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      categories: MOCK_CATEGORIES,
      users: initialUsers,
      addCategory: (cat) => set((state) => ({ categories: [...state.categories, cat] })),
      updateCategory: (id, data) => set((state) => ({
        categories: state.categories.map(c => c.id === id ? { ...c, ...data } : c)
      })),
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter(c => c.id !== id)
      })),
      updateUserStatus: (id, status) => set((state) => ({
        users: state.users.map(u => u.id === id ? { ...u, status } : u)
      })),
    }),
    {
      name: 'mercado360-admin-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// --- Cart Store ---
interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      addItem: (newItem) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === newItem.id);
          let updatedItems;
          if (existingItem) {
            updatedItems = state.items.map((i) =>
              i.id === newItem.id ? { ...i, quantity: i.quantity + newItem.quantity } : i
            );
          } else {
            updatedItems = [...state.items, newItem];
          }
          const total = updatedItems.reduce((acc, item) => {
            const price = item.discountPrice || item.price;
            return acc + (price * item.quantity);
          }, 0);
          return { items: updatedItems, total };
        });
      },
      removeItem: (itemId) => {
        set((state) => {
          const updatedItems = state.items.filter((i) => i.id !== itemId);
          const total = updatedItems.reduce((acc, item) => {
            const price = item.discountPrice || item.price;
            return acc + (price * item.quantity);
          }, 0);
          return { items: updatedItems, total };
        });
      },
      updateQuantity: (itemId, quantity) => {
        set((state) => {
          if (quantity < 1) return state;
          const updatedItems = state.items.map((i) => 
            i.id === itemId ? { ...i, quantity } : i
          );
          const total = updatedItems.reduce((acc, item) => {
            const price = item.discountPrice || item.price;
            return acc + (price * item.quantity);
          }, 0);
          return { items: updatedItems, total };
        });
      },
      clearCart: () => set({ items: [], total: 0 }),
    }),
    {
      name: 'mercado360-cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// --- Order Store ---
interface OrderState {
  orders: Order[];
  addOrder: (order: Order) => void;
  getOrder: (id: string) => Order | undefined;
  getUserOrders: (userId: string) => Order[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      getOrder: (id) => get().orders.find((o) => o.id === id),
      getUserOrders: (userId) => get().orders.filter((o) => o.userId === userId),
      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
      })),
    }),
    {
      name: 'mercado360-orders-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);