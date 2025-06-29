import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navigationbar from "./containers/navigation/Navigationbar";
import Flatmates from "./containers/flatmates/Flatmates";
import Mates from "./containers/mates/Mates";
import Flats from "./containers/flats/Flats";
import About from "./containers/about/About";

function App() {
    return (
        <Router>
            <Navigationbar />
            <Routes>
                <Route path="/flatmates" element={<Flatmates />} />
                <Route path="/mates" element={<Mates />} />
                <Route path="/flats" element={<Flats />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </Router>
    );
}

export default App;
