"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import React, { useState } from "react";

const CommandInput = () => {
  const router = useRouter();

  const [message, setMessage] = useState("");

  const [updated, setUpdated] = useState("");

  const handleChange = (event) => {
    setMessage(event.target.value);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      // 👇 Get input value
      setUpdated(message);
      return router.push(`/${message}`);
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-2 text-[14px]"
    >
      <p className="tracking-[0.04rem]">dulguun:/$</p>
      <input
        type="text"
        name={message}
        value={message}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="bg-transparent outline-none text-[14px] w-full tracking-[0.04rem]"
      />
    </motion.div>
  );
};

export default CommandInput;
