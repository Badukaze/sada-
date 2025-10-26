import React from "react";
import { motion } from "framer-motion";
import { useEffect } from "react";

const ProfileImg = ({ setStage }) => {
  useEffect(() => {
    setTimeout(() => {
      setStage(3);
      console.log("Profile Image has appeared");
    }, 500);
  }, []);
  return (
    <motion.img
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-[200px] h-[200px] rounded-full border-[#164d56] border-2 bg-[#164d56] p-[1px]"
      src="https://i.pinimg.com/736x/47/3f/1f/473f1f664ab5a02e902ae1616850c446.jpg"
      alt=""
    />
  );
};

export default ProfileImg;
