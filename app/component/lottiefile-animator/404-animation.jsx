import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Player } from "@lottiefiles/react-lottie-player";
import github from "../../../public/lottiefiles/github.json";

const PageNotFoundAnimation = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.5,
        ease: [0, 0.71, 0.2, 1.01],
        scale: {
          type: "spring",
          damping: 9,
          //   stiffness: 100,
          //   restDelta: 0.001,
        },
      }}
      className="w-[80%] flex justify-center h-full"
    >
      <div className="w-[800px]  flex justify-center">
        <Player
          autoplay
          loop
          src="https://assets7.lottiefiles.com/packages/lf20_x8drwxma.json"
        ></Player>
      </div>
    </motion.div>
  );
};

export default PageNotFoundAnimation;
