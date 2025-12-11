import React, { useState } from 'react';

function MyComponent() {

    const [foods, setFoods] = useState(['Pizza', 'Burger', 'Sushi']);

    function handleFood() {

        const newFoods = document.getElementById('foodInput').value;
        document.getElementById('foodInput').value = '';

        setFoods(f => [...f, newFoods]);

    }

    function handleRemoveFood(index) {

        setFoods(foods.filter((_, i) => i !== index));

    }

    return (

        <div>

            <h2>My Favorite Foods</h2>

            <ul>

                {foods.map((food, index) => <li key={index} onClick={() => handleRemoveFood(index)}>
                    {food}</li>)}

            </ul>

            <input type="text" id="foodInput" placeholder="Add a new food" />

            <button onClick={handleFood}>Add Food</button>

            <br /><br />

        </div>

    )

}

export default MyComponent;