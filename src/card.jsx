 import profilepic from './assets/jaan.jpeg';
 function Card() {
    return(
        <div className="card">
            <img className="card-img" src={profilepic} alt="Profile pic"  ></img>
            <h1 className="card-title">Jahnavi</h1>
            <p className="card-text">Tech Enthusiast and Content writer</p>

        </div> 
    );
 }
 export default Card;
