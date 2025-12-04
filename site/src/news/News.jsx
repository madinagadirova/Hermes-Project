
import FirstNews from "./First";
import SecondNews from "./Second";
import CombiNews from "./Combine";
import { Route, Router, Routes } from "react-router-dom";


function News() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<CombiNews />} />
                <Route path="/news/First" element={<FirstNews/>} /> 
                // <Route path="/news/Second" element={<SecondNews/>} /> 
            </Routes>
        </Router>
    );
}

export default News;