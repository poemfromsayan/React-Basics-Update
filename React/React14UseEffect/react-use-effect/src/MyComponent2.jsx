import React, { use, useEffect, useState } from 'react';

function MyComponent2() {

    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    useEffect(() => {

        window.addEventListener('resize', HandleResize);
        console.log('EVENT LISTENER ADDED');

        return () => {

            window.removeEventListener('resize', HandleResize);
            console.log('EVENT LISTENER REMOVED');

        }

    }, []);

    useEffect(() => {

        document.title = `Width: ${width}px Height: ${height}px`;

    },[width, height]);


    function HandleResize() {

        setWidth(window.innerWidth);
        setHeight(window.innerHeight);

    }

    return (<>
    
        <p>Width: {width}px</p>
        <p>Height: {height}px</p>
    
    </>);

}

export default MyComponent2;