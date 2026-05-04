import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";
import Signup from "./temp/signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import AIAssistant from "./pages/AIAssistant";
import UltrasoundImageDetector from "./pages/UtrasoundImageDitector";
import Postapartrum from "./pages/Postapartrum";
import Risk from "./pages/Risk";
import MentalHealth from "./pages/Mentalhealth";

function AppRouter({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/home"
        element={isLoggedIn ? <Home /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/ai-assistant"
        element={isLoggedIn ? <AIAssistant /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/risk-prediction"
        element={isLoggedIn ? <Risk /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/mental-health-assessment"
        element={isLoggedIn ? <MentalHealth /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/ultrasound-detector"
        element={
          isLoggedIn ? (
            <UltrasoundImageDetector />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/postpartum-care"
        element={
          isLoggedIn ? (
            <Postapartrum />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to="/home" replace />
          ) : (
            <Login
              onLogin={() => {
                setIsLoggedIn(true);
                navigate("/home");
              }}
              onSwitch={() => navigate("/signup")}
            />
          )
        }
      />
      <Route
        path="/signup"
        element={
          isLoggedIn ? (
            <Navigate to="/home" replace />
          ) : (
            <Signup
              onSignup={() => {
                setIsLoggedIn(true);
                navigate("/home");
              }}
            />
          )
        }
      />
      <Route
        path="*"
        element={<Navigate to={isLoggedIn ? "/home" : "/login"} replace />}
      />
    </Routes>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <AppRouter isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </BrowserRouter>
  );
}

export default App;
