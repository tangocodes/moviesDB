// App.jsx
import { Routes, Route } from "react-router-dom";
import Home from "./home";
import Login from "./Login";
import SignIn from "./SignIn";
import NotFoundPage from "./404-page";
import './App.css'

function App() {
  return (
    <Routes >
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
