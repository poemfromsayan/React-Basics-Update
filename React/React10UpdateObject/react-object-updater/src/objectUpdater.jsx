import React, {useState} from 'react';

function ObjectUpdater() {

    const [car, setCar] = useState({
        brand: "Toyota",
        model: "Corolla",
        year: 2020,
        color: "red"
    });

    function handleBrandChange(event) {

        setCar(c => ({
            ...c,
            brand: event.target.value
        }));

    }

    function handleModelChange(event) {

        setCar(c => ({
            ...c,
            model: event.target.value
        }));

    }

    function handleYearChange(event) {

        setCar(c => ({
            ...c,
            year: event.target.value
        }));

    }

    function handleColorChange(event) {

        setCar(c => ({
            ...c,
            color: event.target.value
        }));

    }

    return (
        <div>
            <h2>Car Information</h2>
            <p>Brand: {car.brand}</p>
            <p>Model: {car.model}</p>
            <p>Year: {car.year}</p>
            <p>Color: {car.color}</p>

            <input type='text' value={car.brand} onChange={handleBrandChange}/> <br/>
            <input type='text' value={car.model} onChange={handleModelChange}/> <br/>
            <input type='number' value={car.year} onChange={handleYearChange}/> <br/>
            <input type='text' value={car.color} onChange={handleColorChange}/> <br/>

        </div>
    );

}

export default ObjectUpdater;