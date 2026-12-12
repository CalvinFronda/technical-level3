import axios from "axios";

const API_URL = "https://dummyjson.com/products";

export const fetchProducts = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    console.log("Error fetching products");
  }
  return response.json();
};

export const fetchProductById = async (id: string) => {
  const response = await fetch(API_URL + "/" + id);
  if (!response.ok) {
    console.log("Error fetching products");
  }
  return response.json();
};
