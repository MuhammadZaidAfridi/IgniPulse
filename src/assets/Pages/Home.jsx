import React from "react";
import { easeIn, easeInOut, easeOut, motion } from "framer-motion";
import vector1 from "../../../public/Images/vector1.png";
import vector2 from "../../../public/Images/vector2.png";
import vector3 from "../../../public/Images/vector3.png";
import vector5 from "../../../public/Images/vector5.png";
import vector4 from "../../../public/Images/vector4.png";
import vector6 from "../../../public/Images/vector6.png";
import vector7 from "../../../public/Images/vector7.png";
// import ProfileCard from '../Components/ProfileCard'
// import Footer from "../Components/Footer";


function Home({scrollToProfile }) {
  return (
    <div
      className="relative w-full bg-fixed h-screen bg-center bg-cover "
      style={{ backgroundImage: `url(${vector4})` }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/90">
        <div className="max-w-[1200px] mx-auto ">
          {/* Hero Section */}
          <div className="w-full  flex md:flex-row flex-col-reverse items-center justify-center   min-h-screen pt-12 mt-[-32px] text-white overflow-hidden mb-5 ">
            {/* Left side  */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, delay: 0.5 }}
              className="  px-6 text-left w-[75%] md:w-[55%] lg:w-[55%] containr mx-auto  "
            >
              <h1 className="text-orange-500 text-xl md:text-3xl lg:text-6xl  font-bold starting ">
                Play game everyday <br /> Become a legends
              </h1>

              <p className=" mt-4  lg:text-gray-300 text-xs md:text-lg ">
                Enter the World of Ultimate Gaming  Adventures. Level Up
                Your Skills with  the Best Games.  Where Every Click 
                Unlocks a New Challenge.
              </p>
              
                <button
                  className="bg-gradient-to-r from-pink-500 to-orange-500 text-white font-semibold py-1 px-3 md:py-2 md:px-7  rounded-md mt-3 
                 hover:from-orange-500 hover:to-pink-500 hover:font-bold hover:cursor-pointer hover:animate-pulse transition-all duration-300"
                   onClick={scrollToProfile}
              >
                  Explore Games
                </button>

            </motion.div>

            {/* Right side  */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, delay: 0.5 }}
              className=" p-2 m-2 w-[75%] md:w-[40%] lg:w-[45%] container mx-auto flex justify-center items-center"
            >
              <img src={vector7} alt="" className=" md:w-[450px] " />
            </motion.div>
            
          </div>
 
        </div>
      
        {/* <ProfileCard />
        <Footer/> */}
      </div>
    </div>
  );
}

export default Home;
