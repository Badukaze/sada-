import React from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";

const FullName = ({ setStage }) => {
  const fullNameArr = "Dulguun Bat-Erdene".split("");
  useEffect(() => {
    setTimeout(() => {
      setStage(5);
    }, 800);
  }, []);
  return (
    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {fullNameArr.map((letter, idx) => (
        <motion.span
          initial={{ opacity: 0, y: -idx * 0.5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, delay: 0.1 * idx }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.p>
  );
};

export default FullName;
