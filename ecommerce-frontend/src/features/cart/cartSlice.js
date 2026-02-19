import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/cart');
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch cart');
  }
});

export const addToCartServer = createAsyncThunk('cart/addToCartServer', async (product, { rejectWithValue }) => {
  try {
    const { id, name, price, image, category_name } = product;
    const response = await api.post('/cart', { productId: id, name, price, image, category_name });
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to add to cart');
  }
});

export const updateCartQuantityServer = createAsyncThunk('cart/updateCartQuantityServer', async ({ productId, quantity }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/cart/${productId}`, { quantity });
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update quantity');
  }
});

export const removeFromCartServer = createAsyncThunk('cart/removeFromCartServer', async (productId, { rejectWithValue }) => {
  try {
    await api.delete(`/cart/${productId}`);
    return productId;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to remove from cart');
  }
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find((i) => 
        i.product_id?.toString() === action.payload.id?.toString() || 
        i.id?.toString() === action.payload.id?.toString()
      );
      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({ 
          ...action.payload, 
          quantity: 1, 
          product_id: action.payload.id.toString(),
          image: action.payload.image
        });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => 
        i.product_id?.toString() !== action.payload.toString() && 
        i.id?.toString() !== action.payload.toString()
      );
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find((i) => 
        i.product_id?.toString() === productId.toString() || 
        i.id?.toString() === productId.toString()
      );
      if (item) {
        item.quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
