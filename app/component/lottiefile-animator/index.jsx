import React from "react";
import { motion } from "framer-motion";
import { Player } from "@lottiefiles/react-lottie-player";
import github from "../../../public/lottiefiles/github.json";

const LottiePlayer = ({ link }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-[80%] flex justify-center h-full"
    >
      <div className="w-[128px] h-[82px] flex justify-center">
        <Player autoplay loop src={link}></Player>
      </div>
    </motion.div>
  );
};

export default LottiePlayer;
