// useEffect() = React hook that tells React DO SOME CODE WHEN (pick one):

// 1. Component Re-Renders
// 2. Component mounts
// The State of a value

import React, { useState, useEffect, use } from 'react';

function MyComponent() {

    const [count, setCount] = useState(0);
    const [color, setColor] = useState('green');

    useEffect(() => {

        document.title = `Count: ${count} ${color}`;

    }, [count, color]); // Empty dependency array means this effect runs only once when the component mounts

    function addCount() {

        setCount(c => c + 1);

    }

    function subtractCount() {

        setCount(c => c - 1);

    }

    function changeColor() {

        setColor(c => c === 'green' ? 'blue' : 'green');

    }

    return(<>
    
        <p style={{color: color}}>Count: {count}</p>

        <button onClick={addCount}>Increment Count</button>

        <button onClick={subtractCount}>Increment Count</button>

        <button onClick={changeColor}>Change Color</button>
    
    </>);

}

export default MyComponent;