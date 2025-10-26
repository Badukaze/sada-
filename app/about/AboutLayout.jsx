import React, { useEffect } from "react";
import { motion } from "framer-motion";

const AboutLayout = ({ children, setStage }) => {
  useEffect(() => {
    setTimeout(() => {
      setStage(2);
    }, 500);
  }, []);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, type: "spring", damping: 8 }}
      className="flex flex-col w-[90%] mx-auto bg-[#15202b] h-[450px] p-[10px_40px_70px_40px] rounded-[2px]  overflow-y-scroll    "
    >
      {children}
    </motion.div>
  );
};

export default AboutLayout;
