
import backgroundImage1 from "../public/Images/backgroundImage1.jpg";

import React, { useRef } from "react";
import Home from "./assets/Pages/Home";
import Cards from "./assets/Components/Cards";
import ProfileCard from "./assets/Components/ProfileCard";
// import Footer from "./assets/Components/Footer";
import Footer from "./assets/Components/Footer";
function App() {
  const profileRef = useRef(null)
  return (
  
    <div
      className="relative w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage1})` }}>
  
  {/* 85% Black Overlay */}
      <div
        className="absolute inset-0 bg-black/85">   
      </div>

  {/* Content on top of overlay */}
      <div
        className="relative z-10"
      >
               {/* <Home />
              <ProfileCard />
              <Footer/> */}
        
        <Home scrollToProfile={() => profileRef.current?.scrollIntoView({ behavior: "smooth" })} />
      <ProfileCard refProp={profileRef} />
    <Footer/>
  </div>

</div>


  );
}

export default App;
