import "./University.css";
export default function University({name,location,fees,image}){
    return(
        <div className="card">
            <img src={image} className="image"/>
            <h2>{name}</h2>
            <p>Location: {location}</p>
            <p>fees: Rs.{fees}</p>

        </div>
    )
}