import React, { useState } from 'react';

function MyComponent () {

    const [count, setCount] = useState(0);

    function incrementCount() {

        // Uses the CURRENT state to calculate the NEXT state.
        // set functions do not trigger an update.
        // React batches together state updates for performance reasons.
        // NEXT State becomes the current state after an update.

        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);

    };

    function decrementCount() {

        setCount(prevCount => prevCount - 1);
        setCount(prevCount => prevCount - 1);
        setCount(prevCount => prevCount - 1);

    };

    function resetCount() {

        setCount(c => c = 0); 

    };

    return (

        <div>

            <h1>Count: {count}</h1>

            <button onClick={incrementCount}>Increment</button>

            <button onClick={decrementCount}>Decrement</button>

            <button onClick={resetCount}>Reset</button>

        </div>

    );

}

export default MyComponent;