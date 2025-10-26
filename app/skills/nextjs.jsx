import React, { useEffect } from "react";
import { motion } from "framer-motion";

const NextJs = ({ setStage }) => {
  const svgVariant = {
    hidden: { rotate: -180, pathLength: 0 },
    visible: {
      pathLength: 1,
      rotate: 0,
      transition: { duration: 1 },
    },
  };

  const pathVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: {
      opacity: 1,
      pathLength: 1,
      transition: { duration: 2, ease: "easeInOut" },
    },
  };
  useEffect(() => {
    setTimeout(() => {
      // setStage()
    });
  }, []);
  return (
    <motion.div className="w-[80%]">
      <svg viewBox="0 0 128 128">
        <motion.path
          initial={{ pathLength: 0, pathOffset: 0 }}
          animate={{ pathLength: 0.1, pathOffset: 1 }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 0,
          }}
          stroke="#61DAFB"
          strokeWidth={2}
          d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64c11.2 0 21.7-2.9 30.8-7.9L48.4 55.3v36.6h-6.8V41.8h6.8l50.5 75.8C116.4 106.2 128 86.5 128 64c0-35.3-28.7-64-64-64zm22.1 84.6l-7.5-11.3V41.8h7.5v42.8z"
        ></motion.path>
      </svg>
    </motion.div>
  );
};

export default NextJs;
