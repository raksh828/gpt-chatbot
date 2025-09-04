// App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ChatPage from "./ChatPage";
import LandingPage from "./LandingPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";
function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Chat Page */}
        <Route path="/chat" element={<ChatPage />} />

        {/* Fallback */}
        <Route
          path="*"
          element={
            <div className="vh-100 d-flex flex-column justify-content-center align-items-center bg-light">
              <h1 className="text-danger">404 - Page Not Found</h1>
              <Link to="/" className="btn btn-primary mt-3">
                Go Home
              </Link>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
