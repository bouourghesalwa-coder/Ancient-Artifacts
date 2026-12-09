import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"
export default function ArtifactDetails() {
    const { id } = useParams();
    const [artifact, setartifact] = useState(null);
    useEffect(() => {
        setartifact(null);
        axios.get(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`)
        .then((res) => {
            setartifact(res.data);
        })
        .catch((err) => {
            console.log(err);
        });
    }, [id]);
    if (artifact === null) {
        return <h2 className="status">Loading artifact...</h2>;
    }
    return (
        <section className="details-page">
            <Link to="/" className="back-link">← Back to Collection</Link>
            <div className="details-card">
                <div className="details-image">
                    <img src={artifact.primaryImage || artifact.primaryImageSmall} alt={artifact.title}/>
                </div>
                <div className="details-content">
                    <span className="details-label">MUSEUM COLLECTION</span>
                    <h1>{artifact.title}</h1>
                    <div className="gold-line"></div>
                    <p className="details-description">{artifact.description ||"Discover this remarkable object from the ancient world."}</p>
                    <div className="artifact-information">
                        <div>
                            <span>Culture</span>
                            <p>{artifact.culture || "Unknown"}</p>
                        </div>
                        <div>
                            <span>Date</span>
                            <p>{artifact.objectDate || "Unknown"}</p>
                        </div>
                        <div>
                            <span>Period</span>
                            <p>{artifact.period || "Not specified"}</p>
                        </div>
                        <div>
                            <span>Medium</span>
                            <p>{artifact.medium || "Not specified"}</p>
                        </div>
                        <div>
                            <span>Department</span>
                            <p>{artifact.department || "Not specified"}</p>
                        </div>
                    </div>
                    <p className="accession">Accession Number: {artifact.accessionNumber}</p>
                </div>
            </div>
        </section>
    );
}