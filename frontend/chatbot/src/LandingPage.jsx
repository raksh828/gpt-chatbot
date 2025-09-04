// LandingPage.jsx
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";

function LandingPage() {
  return (
    <div className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center bg-light text-center">
      <h1 className="fw-bold text-primary display-3 animate__animated animate__fadeInDown">
        Welcome to 🤖 AI Chatbot
      </h1>
      <p className="lead text-muted mb-4 animate__animated animate__fadeInUp">
        Your smart assistant is ready to help you with anything, anytime.
      </p>

      <img
        src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
        alt="Chatbot illustration"
        className="mb-4 animate__animated animate__zoomIn"
        style={{ width: "200px" }}
      />

      <Link
        to="/chat"
        className="btn btn-lg btn-primary px-4 py-2 animate__animated animate__pulse animate__infinite"
      >
        Start Chatting 🚀
      </Link>
    </div>
  );
}

export default LandingPage;
