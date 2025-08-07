import React from "react";
import { PiTiktokLogoThin } from "react-icons/pi";
import { SlSocialFacebook } from "react-icons/sl";
import { SiAmazongames } from "react-icons/si";
import { IoGameControllerOutline } from "react-icons/io5";
import { easeInOut } from "framer-motion";
import {motion} from 'framer-motion'

const socialIcons = [
  {
    id: 1,
    icon: <PiTiktokLogoThin />,
    bgColor: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
  },
  {
    id: 2,
    icon: <SlSocialFacebook />,
    bgColor: "bg-blue-600",
  },
  {
    id: 3,
    icon: <SiAmazongames />,
    bgColor: "bg-red-600",
  },
  {
    id: 4,
    icon: <IoGameControllerOutline />,
    bgColor: "bg-black",
  },
];

const Footer = () => {
  return (
    <div
      className='w-full  bg-gray-200 text-black '
    >
      
            <motion.div
         initial ={{opacity : 0 , y :50 }}
        whileInView ={{opacity : 1 , y : 0 }}
        transition ={{duration : 1 , ease :easeInOut }}
        className="flex flex-col md:flex-row justify-between items-center max-w-[1200px] mx-auto p-6 text-xl gap-6 md:gap-0 ">
        <p className="text-center md:text-left hover:cursor-pointer">
          © 2025 IgniPulse All Rights Reserved
        </p>

        <div className="flex gap-7 p-2 ">
          {socialIcons.map(({ id, icon, bgColor }) => (
            <div
              key={id}
              className="relative w-12 h-12 bg-white rounded-full overflow-hidden group hover:cursor-pointer"
            >
              <div
                className={`absolute inset-0 ${bgColor} 
                  translate-y-full group-hover:translate-y-0 
                  transition-transform duration-500 ease-in-out`}
              ></div>
              <div
                className="relative z-10 text-black text-2xl 
                  flex items-center justify-center w-full h-full p-2 
                  group-hover:text-white transition-colors duration-300"
              >
                {icon}
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-center md:text-right hover:cursor-pointer">Policy and Privacy</h3>
      </motion.div> 
    
    </div>
  );
};

export default Footer;
