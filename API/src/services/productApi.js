import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

export const getProducts = () => axios.get(API_URL);
export const addProductApi = (product) => axios.post(API_URL, product);
export const updateProductApi = (id, product) =>
  axios.put(`${API_URL}/${id}`, product);
export const deleteProductApi = (id) => axios.delete(`${API_URL}/${id}`);
