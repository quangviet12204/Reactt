import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import HomePage from "./page/Homepage";
import ProductPage from "./page/ProductPage";
import AboutMe from "./page/Aboutme";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Policy from "./Policy/Policy";

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <main className="content">
          <Routes>
            {/* Trang chính */}
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/aboutme" element={<AboutMe />} />

            {/* Các trang chính sách */}
            <Route path="/policy" element={<Policy />} />
            
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
