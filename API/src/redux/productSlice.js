import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getProducts,
  addProductApi,
  updateProductApi,
  deleteProductApi,
} from "../services/productApi";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await getProducts();
    return response.data;
  }
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (product) => {
    const response = await addProductApi(product);
    return response.data;
  }
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, product }) => {
    const response = await updateProductApi(id, product);
    return response.data;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    await deleteProductApi(id);
    return id;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder

      // -------- READ (GET) --------
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // -------- CREATE (ADD) --------
      .addCase(addProduct.fulfilled, (state, action) => {
        // FakeStore kabhi-kabhi id return nahi karta,
        // isliye temporary id add kar dete hain
        const newProduct = {
          ...action.payload,
          id: action.payload.id || Date.now(),
        };

        state.items.push(newProduct);
      })

      // -------- UPDATE (EDIT) --------
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (p) => p.id === action.payload.id
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      // -------- DELETE --------
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export default productSlice.reducer;
