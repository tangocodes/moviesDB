import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import NotFoundPage from "./404-page";

function Routing() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Routing;
