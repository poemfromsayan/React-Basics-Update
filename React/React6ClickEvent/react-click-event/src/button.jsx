
function Button() {

    let count = 0;
    
    const handleClick1 = (event) => event.target.textContent = "AY!";

    // const handleClick2 = (name) => {

        //if(count < 3) {
            //console.log(`Button Clicked by ${name} for ${count} times.`);
            //count++;
        //}
        //else {

            //console.log("Click limit exceeded");

        //}

    //};

    // const handleClick3 = (name) => console.log(`Button Clicked by ${name}`);

    return (<button onClick={(event) => handleClick1(event)}> Click Me </button>);

}

export default Button;