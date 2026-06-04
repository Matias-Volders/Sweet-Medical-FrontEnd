import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./feature/home/Home";
import Header from "./components/headers/Header";

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <Header />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;