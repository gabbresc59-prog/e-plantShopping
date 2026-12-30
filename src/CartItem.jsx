import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

const CartItem = ({ plantsList, onContinueShopping }) => {
  console.log("Inside cartItem");
  const cart = useSelector(state => state.cart.items);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    var total = 0;
    console.log("Inside calculateTotalAmount. Cart = ", cart);
    cart.forEach((item) => {
        if (item.quantity > 0) {
            total += item.quantity * parseFloat(item.cost.substring(1));
        }
    });
    return total;
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = (e) => {
    alert('Functionality to be added for future reference');
  };


  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
        dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
        if (item.quantity = 1) {
            dispatch(removeItem( item.name ));
        }
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
    console.log("After removeItem. plantsList = ", plantsList);
    plantsList.map((category, index) => {
        let product = category.plants.find(products => products.name === item.name);
        if (product) {
            console.log ("Found Product = ", product, " Added to cart = ", addedToCart[product.name]);
            setAddedToCart((prevState) => ({ // Update the local state to reflect that the product has been added
                ...prevState, // Spread the previous state to retain existing entries
                [product.name]: false, // Set the current product's name as a key with value 'false' to mark it as removed
            }));
        }
    });
  };

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {
    let totalCost = item.quantity * parseFloat(item.cost.substring(1));
    return totalCost;
  };

  return (
    <div className="cart-container">
      <h2 style={{ color: 'black' }}>Total Cart Amount: ${calculateTotalAmount()}</h2>
      <div>
        {cart.map(item => (
          <div className="cart-item" key={item.name}>
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <div className="cart-item-name">{item.name}</div>
              <div className="cart-item-cost">{item.cost}</div>
              <div className="cart-item-quantity">
                <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                <span className="cart-item-quantity-value">{item.quantity}</span>
                <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
              </div>
              <div className="cart-item-total">Total: ${calculateTotalCost(item)}</div>
              <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px', color: 'black' }} className='total_cart_amount'></div>
      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={(e) => handleContinueShopping(e)}>Continue Shopping</button>
        <br />
        <button className="get-started-button1" onClick={(e) => handleCheckoutShopping(e)}>Checkout</button>
      </div>
    </div>
  );
};

export default CartItem;


