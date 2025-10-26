import React from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";

const CommandDescription = ({ setStage, style, text, stage, time }) => {
  const CommandDescriptionArr = text.split("");
  useEffect(() => {
    setTimeout(() => {
      setStage(stage);
    }, time);
  }, []);
  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={style}
    >
      {CommandDescriptionArr.map((letter, idx) => (
        <motion.span
          initial={{ opacity: 0, y: -idx * 0.5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, delay: 0.022 * idx }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.p>
  );
};

export default CommandDescription;
