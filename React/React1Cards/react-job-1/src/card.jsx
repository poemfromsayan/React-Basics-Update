import profilePic from './assets/profilep.png'

function Card () {

    return(

        <div className="card">

            <img className='card-image' src={profilePic} alt="Una versión animé de mi mismo."></img>
            <h2 className='card-title'>Pantera Chill</h2>
            <p className='card-text'>Una versión animé de mi mismo.</p>

        </div>

    );

}

export default Card