import { createContext, useEffect, useState } from "react";
import axios from 'axios';

// ⭐ ADD THIS IMPORT
import {food_list as staticFoodList, image_map } from "../../assets/assets";

export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState({});
    const url = "http://localhost:4000";
    const [token, setToken] = useState("");

    const [food_list, setFoodList] = useState([]);

  const addToCart = async (itemId) => {

    // 🛑 SAFETY CHECK: If food_list is not loaded yet, skip
    const itemExists = food_list.some(item => item._id === itemId);
    if (!itemExists) {
        console.warn("Trying to add item that does not exist:", itemId);
        return;
    }

    setCartItems(prev => ({
        ...prev,
        [itemId]: (prev[itemId] || 0) + 1
    }));

    if (token) {
        await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
    }
   };

    const removeFromCart = async (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
        if (token) {
            await axios.post(url + '/api/cart/remove', { itemId }, { headers: { token } })
        }
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);
                totalAmount += itemInfo.price * cartItems[item];
            }
        }
        return totalAmount;
    }

    // ⭐ FIX IMAGE ISSUE HERE

const fetchFoodList = async () => {
  try {
    const response = await axios.get(url + "/api/food/list");
    const data = response?.data?.data || [];

    const backendFood = data.map(item => ({
      ...item,
       image: item.image.startsWith("http")
      ? item.image                                         // Use backend URL directly
      : image_map[item.image] || `${url}/uploads/${item.image}`   // backend uploaded images
    }));

    setFoodList([
      ...staticFoodList,
      ...backendFood
    ]);

  } catch (err) {
    console.error("Error loading food list:", err);
    setFoodList(staticFoodList);
  }
};



    const loadCartData = async (token) => {
        const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } })
        setCartItems(response.data.cartData);
    }

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            if (localStorage.getItem("token")) {
                setToken(localStorage.getItem("token"));
                await loadCartData(localStorage.getItem("token"))
            }
        }
        loadData();
    }, [])

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    }

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;
