
function Food() {

    const food1 = "Pizza";
    const food2 = "Sushi";
    const food3 = "Tacos";

    return(

        <ul>

            <li>Salami</li>
            <li>{food1}</li>
            <li>{food2.toUpperCase()}</li>

        </ul>

    );

}

export default Food