import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./src/Pages/login";
import App from "./src/App";
const Index = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home/:id" element={<App/>} />
           
        </Routes>
    </BrowserRouter>
  );
}

export default Index;