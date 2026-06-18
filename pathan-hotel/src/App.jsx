import { Routes, Route } from "react-router-dom";
import HomeComponents from "./Components/HomeComponents/HomeComponents.jsx";
import HeritageComponents from "./Components/HeritageComponents/HeritageComponents.jsx";
import MenuComponents from "./Components/MenuComponents/MenuComponents.jsx";
// import GalleryComponents from "./Components/GalleryComponents/GalleryComponents.jsx";
import ContactComponents from "./Components/ContactComponents/ContactComponents.jsx";



function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeComponents />} />
      <Route path="/heritage" element={<HeritageComponents />} />
      <Route path="/menu" element={<MenuComponents />} />
      {/* <Route path="/gallery" element={<GalleryComponents />} /> */}
      <Route path="/contact" element={<ContactComponents />} />
     

    </Routes>
  );
}

export default App;