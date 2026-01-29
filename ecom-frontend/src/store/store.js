import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const useProductStore = create((set, get) => ({
  products: [],
  currentPage: 1,
  productsPerPage: 8,
  selectedCategory: 'all',
  loading: false,
  
  fetchProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get(`${API_URL}/products`);
      set({ products: response.data, loading: false });
    } catch (error) {
      console.error('Error fetching products:', error);
      set({ loading: false });
    }
  },
  
  getPaginatedProducts: () => {
    const state = get();
    const { products, currentPage, productsPerPage, selectedCategory } = state;
    
    let filtered = products;
    if (selectedCategory !== 'all') {
      filtered = products.filter(p => p.category === selectedCategory);
    }
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return filtered.slice(startIndex, endIndex);
  },
  
  getTotalPages: () => {
    const state = get();
    const { products, productsPerPage, selectedCategory } = state;
    
    let filtered = products;
    if (selectedCategory !== 'all') {
      filtered = products.filter(p => p.category === selectedCategory);
    }
    
    return Math.ceil(filtered.length / productsPerPage);
  },
  
  // Memoize selector outputs to prevent infinite loops
  paginatedProductsSelector: (state) => {
    const { products, currentPage, productsPerPage, selectedCategory } = state;
    
    let filtered = products;
    if (selectedCategory !== 'all') {
      filtered = products.filter(p => p.category === selectedCategory);
    }
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return filtered.slice(startIndex, endIndex);
  },
  


  
  totalPagesSelector: (state) => {
    const { products, productsPerPage, selectedCategory } = state;
    
    let filtered = products;
    if (selectedCategory !== 'all') {
      filtered = products.filter(p => p.category === selectedCategory);
    }
    
    return Math.ceil(filtered.length / productsPerPage);
  },
  
  setCurrentPage: (page) => set({ currentPage: page }),
  setCategory: (category) => set({ selectedCategory: category, currentPage: 1 }),
  
  nextPage: () => {
    const state = get();
    const { currentPage } = state;
    const totalPages = Math.ceil(
      state.selectedCategory === 'all' 
        ? state.products.length / state.productsPerPage
        : state.products.filter(p => p.category === state.selectedCategory).length / state.productsPerPage
    );
    
    if (currentPage < totalPages) {
      set({ currentPage: currentPage + 1 });
    }
  },
  
  prevPage: () => {
    const { currentPage } = get();
    if (currentPage > 1) {
      set({ currentPage: currentPage - 1 });
    }
  },
}));