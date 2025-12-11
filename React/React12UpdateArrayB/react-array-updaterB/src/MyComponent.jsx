import React, {useState} from 'react';
import { use } from 'react';

function MyComponent() {

    const [cars, setCars] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    function HandleAddCar() {
        const newCar = {
            year: carYear,
            make: carMake,
            model: carModel
        };
        setCars(c => [...c, newCar]);

        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");

    }

    function HandleRemoveCar(index) {

        setCars(c => c.filter((_, i) => i !== index));

    }

    function HandleYearChange(event) {

        setCarYear(event.target.value);

    }

    function HandleMakeChange(event) {

        setCarMake(event.target.value);

    }

    function HandleModelChange(event) {

        setCarModel(event.target.value);

    }

    return (

        <div>

            <h2>Car List</h2>

            <ul>

                {cars.map((car, index) => (

                    <li key={index} onClick={() => HandleRemoveCar(index)} style={{cursor: 'pointer'}}>

                        {car.year} {car.make} {car.model}

                    </li>

                ))}

            </ul>

            <input type="number" value={carYear} onChange={HandleYearChange} placeholder="Year" /> <br/>
            <input type="text" value={carMake} onChange={HandleMakeChange} placeholder="Enter Car Make" /> <br/>
            <input type="text" value={carModel} onChange={HandleModelChange} placeholder="Enter Car Model" /> <br/>
            <button onClick={HandleAddCar}>Add Car</button> <br/>

        </div>

    );

}

export default MyComponent;