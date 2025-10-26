import React from "react";
import { motion } from "framer-motion";

const FramerMotion = () => {
  return (
    <motion.div className="w-[80%]">
      <svg
        // height="2500"
        viewBox="3.7 3.7 43.6 43.6"
        // width="2500"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0, fill: "#000" }}
          animate={{ pathLength: 0.1, pathOffset: 1, fill: "#59529d" }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 0,
          }}
          stroke="#61DAFB"
          strokeWidth={1}
          d="m47.3 3.7v21.8l-10.9 10.9-10.9 10.9-10.9-10.9 10.9-10.9v.1-.1z"
          fill="#59529d"
        />
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0, fill: "#000" }}
          animate={{ pathLength: 0.1, pathOffset: 1, fill: "#5271b4" }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 0,
          }}
          stroke="#61DAFB"
          strokeWidth={1}
          d="m47.3 25.5v21.8l-10.9-10.9z"
          fill="#5271b4"
        />
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0, fill: "#000" }}
          animate={{ pathLength: 0.1, pathOffset: 1, fill: "#bb4b96" }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 0,
          }}
          stroke="#61DAFB"
          strokeWidth={1}
          d="m25.5 25.5-10.9 10.9-10.9 10.9v-43.6l10.9 10.9z"
          fill="#bb4b96"
        />
      </svg>
    </motion.div>
  );
};

export default FramerMotion;
