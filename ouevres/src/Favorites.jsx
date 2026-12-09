import { useSelector, useDispatch } from "react-redux"
import { removefavorite } from "./actions"
import { Link } from "react-router-dom"
export default function Favorites() {
    const favorites = useSelector((state) => state.favorites);
    const dispatch = useDispatch();
    return (
     <section className="artifacts-section">
        <div className="section-heading">
            <span>YOUR PERSONAL COLLECTION</span>
            <h1>My Favorites</h1>
        </div>
     <div className="artifacts-container">
        {favorites.map((a) => (
            <div className="artifact-card" key={a.objectID}>
                <div className="card-image">
                    <img src={a.primaryImageSmall} alt={a.title}/>
                </div>
                <div className="card-content">
                    <p className="card-civilization">{a.culture || "Ancient Civilization"}</p>
                    <h2>{a.title}</h2>
                    <p className="card-date">{a.objectDate}</p>
                    <div className="card-actions">
                        <Link to={`/details/${a.objectID}`}> View Details </Link>
                        <button onClick={() => dispatch(removefavorite(a.objectID))}> Remove </button>
                    </div>
                </div>
            </div>
        ))}
     </div>
         {favorites.length === 0 && (<h2 className="empty-message">No favorites yet</h2>)}
        </section>
    );
}