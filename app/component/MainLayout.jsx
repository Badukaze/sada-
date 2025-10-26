"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { BiChevronDown } from "react-icons/bi";
import { RxCross2, RxDash } from "react-icons/rx";
import { BsDash } from "react-icons/bs";

// import useCommand from "../../context/command";

const MainLayout = ({ children }) => {
  const [isThreeBtnsHovered, setIsThreeBtnsHovered] = useState(false);
  // const command = useCommand();
  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ defaults: { duration: 0.75, ease: "power4" } });

  let terminalRef = useRef(),
    terminalNameRef = useRef(),
    terminalCommandLineRef = useRef();

  return (
    <>
      <div className="bg-[#15202b] h-[100vh] flex justify-center items-center">
        <div
          ref={(el) => (terminalRef = el)}
          className="w-[90%] h-[650px] bg-transparent border-[#164d56] border-[1.5px] rounded-[8px] overflow-hidden"
        >
          {/* terminal top section */}
          <div className="p-2 flex items-center justify-between h-[60px] border-b-[1.5px] border-[#164d56]">
            <p
              ref={(el) => (terminalNameRef = el)}
              className="text-white text-[14px] font-bold"
            >
              Dulguun Terminal
            </p>
            <div
              onMouseEnter={() => setIsThreeBtnsHovered(true)}
              onMouseLeave={() => setIsThreeBtnsHovered(false)}
              className="flex gap-[12px]"
            >
              {btns.map((btn, idx) => (
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.3 }}
                  className={`${btn.color} w-[18px] h-[18px] rounded-full relative flex items-center justify-center`}
                >
                  <AnimatePresence>
                    {isThreeBtnsHovered ? (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.9, rotateZ: -180 }}
                        animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
                        exit={{ opacity: 0, scale: 0.9, rotateZ: 180 }}
                        transition={{ duration: 0.2 }}
                        className="absolute"
                      >
                        {btn.icon}
                      </motion.span>
                    ) : (
                      ""
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* terminal layouts */}
          <div
            // ref={(el) => (terminalCommandLineRef = el)}
            className=" p-[15px_20px] text-[#bbb] text-[14px] font-medium bg-[rgba(25,39,52,0.8)] h-full flex flex-col gap-8  overflow-y-scroll relative"
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

const btns = [
  {
    tag: "#",
    color: "bg-[#2aca3e]",
    icon: <BiChevronDown onClick={() => history.back()} />,
  },
  {
    tag: "dash",
    color: "bg-[#fec02f]",
    icon: <BsDash />,
  },
  {
    tag: "exit",
    color: "bg-[#fc6058]",
    icon: <RxCross2 size={12} />,
  },
];

export default MainLayout;
