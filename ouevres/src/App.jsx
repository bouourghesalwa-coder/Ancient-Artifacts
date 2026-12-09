import "./App.css"
import { useState, useEffect } from "react"
import axios from "axios"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Nav from "./Nav"
import Artifacts from "./Artifacts"
import ArtifactDetails from "./ArtifactDetails"
import Favorites from "./Favorites"
export default function App() {
    const [artifacts, setartifacts] = useState([]);
    const [loading, setloading] = useState(true);
    const [error, seterror] = useState("");
    useEffect(() => {
      const civilizations = ["egypt", "roman", "greek", "mesopotamia"];
      const requests = civilizations.map((name) => {
        return axios.get(`https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&q=${name}&limit=5&offset=0`)
        .catch((err) => {
            console.log("Search error:", name, err);
            return null;
        });
    });
    Promise.all(requests)
        .then((results) => {
            const ids = results
                .filter((res) => res !== null)
                .flatMap((res) => res.data.objectIDs || [])
                .slice(0, 40);
            const uniqueIds = [...new Set(ids)];
            if (uniqueIds.length === 0) {
                seterror("No artifacts found");
                setloading(false);
                return;
            }
            const objectRequests = uniqueIds.map((id) => {
                return axios.get(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`)
                .catch((err) => {
                    console.log("Object error:", id, err);
                    return null;
                });
            });
            Promise.all(objectRequests)
                .then((objects) => {
                    const data = objects
                        .filter((res) => res !== null)
                        .map((res) => res.data)
                        .filter((a) =>
                            a.objectID &&
                            a.title &&
                            a.primaryImageSmall
                        );
                    if (data.length === 0) {
                        seterror("No artifact images available");
                    }
                    setartifacts(data);
                    setloading(false);
                });
        });
}, []);
    const heroArtifact = artifacts.find((a) =>/sculpture|statue|bust/i.test((a.objectName || "") + " " + (a.classification || "") )) || artifacts[0];
    return (
        <BrowserRouter>
            <div className="app">
                <header className="hero">
                  {heroArtifact && (
                    <img className="hero-image" src={heroArtifact.primaryImage} alt={heroArtifact.title}/>
                  )}
                  <div className="hero-overlay">
                    <span>EXPLORE THE ANCIENT WORLD</span>
                    <h1>Ancient Artifacts</h1>
                    <p>Discover the stories behind the treasures of ancient civilizations.</p>
                  </div>
                </header>
                <Nav />
                {loading && <h2 className="status">Loading artifacts...</h2>}
                {error && <h2 className="status">{error}</h2>}
                {!loading && !error && (
                    <Routes>
                        <Route path="/" element={<Artifacts artifacts={artifacts} />}/>
                        <Route path="/details/:id" element={<ArtifactDetails />}/>
                        <Route path="/favorites" element={<Favorites />}/>
                        <Route path="*" element={<h1>Page not found</h1>}/>
                    </Routes>
                )}
            </div>
        </BrowserRouter>
    );
}