import React from "react";
import { motion } from "framer-motion";
import { Player } from "@lottiefiles/react-lottie-player";
import reactNative from "../../../public/lottiefiles/reactjs.json";

const SuccessfulAlert = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-[350px] flex justify-center items-center mx-auto"
    >
      <div className="w-[100%] flex justify-center">
        <Player
          autoplay
          loop
          src="https://assets9.lottiefiles.com/private_files/lf30_oplw77ee.json"
        ></Player>
      </div>
    </motion.div>
  );
};

export default SuccessfulAlert;
