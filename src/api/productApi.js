import api from "./axiosConfig";


const getAll = async () => {
    try {
        const response = await api.get("/products");
        return response.data.products;
    } catch (error) {
        throw new Error("Error fetching products:");
    }
};

const getById = async (id) => {

  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Could not fetch product");
  }
};

const create = async (data) => {
    try {
        const response = await api.post("/products/add", data)
        return response.data;
        
    } catch (error) {
        throw new Error(error.message);
    }
};

const update = async (id, data) => {
    try {
        const response = await api.put(`/products/${id}`, data);
        return response.data;
    } catch (error) {
        throw new Error(error.message);
    }
};

const remove = async (id) => {
    try {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    } catch (error) {
        throw new Error(error.message);
    }
};

export { getAll, getById, create, update, remove };