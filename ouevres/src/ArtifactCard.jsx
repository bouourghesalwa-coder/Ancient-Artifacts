import { Link } from "react-router-dom"
import { useDispatch } from "react-redux"
import { addfavorite } from "./actions"
export default function ArtifactCard(props) {
    const dispatch = useDispatch();
    return (
        <div className="artifact-card">
            <div className="card-image">
                <img src={props.image} alt={props.nom}/>
            </div>
            <div className="card-content">
                <p className="card-civilization">{props.civilization || "Ancient Civilization"}</p>
                <h2>{props.nom}</h2>
                <p className="card-date">{props.date}</p>
                <p className="card-description">{props.description || "Historical artifact"}</p>
                <div className="card-actions">
                    <Link to={`/details/${props.id}`}>
                        View Details
                    </Link>
                    <button onClick={() => dispatch(addfavorite(props.artifact))}>♡</button>
                </div>
            </div>
        </div>
    );
}