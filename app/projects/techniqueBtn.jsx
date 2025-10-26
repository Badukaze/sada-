"use client";
import React, { useEffect } from "react";

const TechniqueBtn = ({ category, setStage, stage }) => {
  useEffect(() => {
    if (stage) {
      setTimeout(() => {
        setStage(stage);
      }, 2000);
    }
  }, []);
  return (
    <div
      //   key={idx}
      className="p-[3px] rounded-[2px] uppercase tracking-[0.06rem] border-[#bbb] border-[1.5px] text-[12px] font-light text-center"
    >
      {category}
    </div>
  );
};

export default TechniqueBtn;
