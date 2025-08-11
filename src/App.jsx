import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogsDeatils"
import Contact from "./pages/Contact";

export default function App() {
  return (
    <>
      <Navbar/>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<BlogDetails />} />{" "}
        {/* Blog Details route */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}
