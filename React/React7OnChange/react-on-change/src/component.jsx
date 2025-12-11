import React, { useState } from 'react';

function Component() {

    const [name, setName] = useState('Guest');
    const [quantity, setQuantity] = useState();
    const [comment, setComment] = useState('');
    const [payment, setPayment] = useState('Credit Card');
    const [shipping, setShipping] = useState('Standard');

    function handleChange(event) {

        setName(event.target.value);
    }

    function handleQuantityChange(event) {

        setQuantity(event.target.value);
    }

    function handleCommentChange(event) {

        setComment(event.target.value);
    }

    function handlePaymentChange(event) {

        setPayment(event.target.value);
    }

    function handleShippingChange(event) {

        setShipping(event.target.value);
    }

    return (

        <div> 

            <input value = {name} onChange = {handleChange}></input>
            <p> Hello, {name} </p>

            <input type="number" value={quantity} onChange={handleQuantityChange} />
            <p> Quantity: {quantity} </p>

            <textarea value={comment} onChange={handleCommentChange} />
            <p> Comment: {comment} </p>

            <select value={payment} onChange={handlePaymentChange}>
                <option value="Credit Card"> Credit Card </option>
                <option value="PayPal"> PayPal </option>
                <option value="Bitcoin"> Bitcoin </option>
            </select>
            <p> Payment Method: {payment} </p>

            <label> </label>
            <input type="radio" value="Standard" checked={shipping === 'Standard'} onChange={handleShippingChange} /> Standard
            <input type="radio" value="Express" checked={shipping === 'Express'} onChange={handleShippingChange} /> Express
            <p> Shipping Method: {shipping} </p>

        </div>

    );

}

export default Component