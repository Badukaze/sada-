import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const Mui = () => {
  return (
    <motion.div className="w-[80%]">
      <svg
        viewBox="0 0 600 476.30000000000007"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0, fill: "#000" }}
          animate={{ pathLength: 1, pathOffset: 1, fill: "#00b0ff" }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 1.2,
          }}
          stroke="#61DAFB"
          strokeWidth={2}
          d="M0 259.8V0l225 129.9v86.6L75 129.9v173.2z"
          fill="#00b0ff"
        />
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0, fill: "#000" }}
          animate={{ pathLength: 1, pathOffset: 1, fill: "#0081cb" }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 1.2,
          }}
          stroke="#61DAFB"
          strokeWidth={2}
          d="M225 129.9L450 0v259.8l-150 86.6-75-43.3 150-86.6v-86.6l-150 86.6z"
          fill="#0081cb"
        />
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0, fill: "#000" }}
          animate={{ pathLength: 1, pathOffset: 1, fill: "#00b0ff" }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 1.2,
          }}
          stroke="#61DAFB"
          strokeWidth={2}
          d="M225 303.1v86.6l150 86.6v-86.6z"
          fill="#00b0ff"
        />
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0, fill: "#000" }}
          animate={{ pathLength: 1, pathOffset: 1, fill: "#0081cb" }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 1.2,
          }}
          stroke="#61DAFB"
          strokeWidth={2}
          d="M375 476.3l225-129.9V173.2l-75 43.3v86.6l-150 86.6zm150-346.4V43.3L600 0v86.6z"
          fill="#0081cb"
        />
      </svg>
    </motion.div>
  );
};

export default Mui;
