import axios from 'axios';
 
export const getProducts = async ( ) => {
  try {
    const response = await axios.get("https://fakestoreapi.com/products");
    return response.data;
  } catch (error) {
    console.error(`Error fetching data:`, error);
    throw error;
  }
};

export const getAdminProducts= async (page = 1) =>{
try {
  const limit = 10;
    const skip = (page - 1) * limit;
  const response = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
  return response.data.products ;
  
} catch (error) {
  console.error(`Error fetching data:`, error);
    throw error;
}
}

export const getProductsDetail = async (id) => {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching data:`, error);
    throw error;
  }
};

// Example usage:
// login('mor_2314', '83r5^_');
export const postLoginDetails = async(username,password) =>{
   try {
    const response = await axios.post("https://fakestoreapi.com/auth/login", {
      username: username,
      password: password
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching data:`, error);
    throw error;
  }
}


