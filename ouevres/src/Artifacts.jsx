import { useState } from "react"
import ArtifactCard from "./ArtifactCard"
export default function Artifacts(props) {
    const [search, setsearch] = useState("");
    const [civilization, setcivilization] = useState("all");
    const filteredartifacts = props.artifacts.filter((a) => {
        const title = (a.title || "").toLowerCase();
        const culture = (a.culture || "").toLowerCase();
        const matchSearch = title.includes(search.toLowerCase());
        let matchCivilization = true;
        if (civilization === "egypt") {
            matchCivilization = culture.includes("egypt");
        }
        else if (civilization === "rome") {
            matchCivilization = culture.includes("roman");
        }
        else if (civilization === "greece") {
            matchCivilization = culture.includes("greek");
        }
        else if (civilization === "mesopotamia") {
            matchCivilization =
                culture.includes("mesopotamian") ||
                culture.includes("assyrian") ||
                culture.includes("babylonian") ||
                culture.includes("sumerian") ||
                culture.includes("akkadian");
        }
        return matchSearch && matchCivilization;
    });
    return (
        <section className="artifacts-section">
            <div className="section-heading">
                <span>THE COLLECTION</span>
                <h1>Explore Artifacts</h1>
                <p>Discover remarkable objects from ancient history.</p>
            </div>
            <div className="filters">
                <input type="text" placeholder="Search by artifact name..." value={search} onChange={(e) => setsearch(e.target.value)}/>
                <select value={civilization} onChange={(e) => setcivilization(e.target.value)}>
                    <option value="all">All Civilizations</option>
                    <option value="egypt">Ancient Egypt</option>
                    <option value="rome">Ancient Rome</option>
                    <option value="greece">Ancient Greece</option>
                    <option value="mesopotamia">Mesopotamia</option>
                </select>
            </div>
            <p className="results-count">{filteredartifacts.length} artifacts found</p>
            <div className="artifacts-container">
                {filteredartifacts.map((a) => (
                    <ArtifactCard
                        key={a.objectID}
                        id={a.objectID}
                        nom={a.title}
                        image={a.primaryImageSmall}
                        civilization={a.culture}
                        date={a.objectDate}
                        description={a.period || a.medium}
                        artifact={a}
                    />
                ))}
            </div>
            {filteredartifacts.length === 0 && (
                <h2 className="empty-message">No artifacts found</h2>
            )}
        </section>
    );
}