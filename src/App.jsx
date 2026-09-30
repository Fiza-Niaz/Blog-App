
import { BrowserRouter, Routes, Route } from "react-router-dom"
    import "./App.css";

import Navbar from "./components/Navbar";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateBlog from "./pages/CreateBlog";
import CategoryBlogs from "./pages/CategoryBlogs";
import BlogDetails from "./pages/BlogDetails";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/create-blog" element={<CreateBlog />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/blog/:id" element={<BlogDetails />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/category/:category" element={<CategoryBlogs />} />
    </Routes>
      

      
    </BrowserRouter>
  );
}

export default App;
