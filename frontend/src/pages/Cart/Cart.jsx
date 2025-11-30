import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../components/context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {

  const { cartItems, food_list, removeFromCart, getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className="cart-items">

        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <br />
        <hr />

        {/* 🚀 Fixed Loop */}
        {Object.keys(cartItems).map(itemId => {

          const qty = cartItems[itemId];
          if (qty <= 0) return null;

          const itemInfo = food_list.find(p => p._id === itemId);
          if (!itemInfo) return null;   // 🔥 Prevent crash

          return (
            <div key={itemId}>
              <div className="cart-items-title cart-items-item">

                {/* 🔥 FIXED IMAGE URL */}
                <img src={itemInfo.image} alt={itemInfo.name} />

                <p>{itemInfo.name}</p>
                <p>${itemInfo.price}</p>
                <p>{qty}</p>
                <p>${itemInfo.price * qty}</p>

                <p onClick={() => removeFromCart(itemId)} className='cross'>x</p>
              </div>
              <hr />
            </div>
          );
        })}

      </div>

      {/* 🚀 CART SUMMARY */}
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>

          <div>
            <div className="cart-total-detail">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />

            <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />

            <div className="cart-total-detail">
              <b>Total</b>
              <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
            </div>
          </div>

          <button onClick={() => navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text" placeholder='Promo Code' />
              <button>Submit</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
