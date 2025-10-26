"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { motion, useAnimate, useInView } from "framer-motion";
import Image from "next/image";
import MainLayout from "../component/MainLayout";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import Typewriter from "../component/typewriter";
import { useEffect, useRef, useState } from "react";
import CommandInput from "../component/CommandInput";
import CommandDescription from "../help/CommandDescription";
import LottiePlayer from "../component/lottiefile-animator";
import NextJs from "./nextjs";
import ReactJs from "./reactjs";
import NodeJs from "./node";
import Tailwind from "./tailwind";
import Bootstrap from "./bootstrap";
import Html from "./html";
import Css from "./css";
import Js from "./js";
import Mui from "./mui";
import NestJs from "./nest";
import MongoDB from "./mongodb";
import MySql from "./mysql";
import Git from "./git";
import Prisma from "./prisma";
import Blender from "./blender";
import Python from "./python";
import FramerMotion from "./framer-motion";
import ReactNative from "../component/lottiefile-animator/reactNative";
import { Link, Element } from "react-scroll";

const Skilss = () => {
  // gsap.registerPlugin(ScrollTrigger);

  const [stage, setStage] = useState(0);
  let skillContainer = useRef(),
    technicalSkillsRef = useRef(),
    learningRef = useRef(),
    hobbiesRef = useRef(),
    interestsRef = useRef();
  const scrollSection = (elementRef) => {
    console.log(elementRef.current.offsetTop);
    console.log(skillContainer);
    skillContainer.scrollTo({
      top: elementRef.current.offsetTop,
      behavior: "smooth",
    });
  };
  const learningControl = useAnimate();
  const isInViewLearning = useInView(learningRef);
  // console.log(isInViewLearning);

  useEffect(() => {}, []);

  const ref = useRef(null),
    isInView = useInView(ref, { once: false }),
    mainControls = useAnimate();

  const [coordinate, setCoordinate] = useState(
    typeof window !== "undefined"
      ? document.scrollingElement?.scrollHeight
      : undefined
  );

  return (
    <MainLayout>
      <div
        ref={(el) => (skillContainer = el)}
        className="flex flex-col overflow-y-scroll "
      >
        <div className="h-[70vh]  " ref={technicalSkillsRef}>
          {stage > -1 && (
            <div className="flex items-center gap-1 pt-[40px] ">
              <span onClick={() => scrollSection(learningRef)}>
                {" "}
                <MdOutlineKeyboardDoubleArrowRight />
              </span>
              {/* <Typewriter
              text="Skills"
              duration={50}
              setStage={setStage}
              whatStage={1}
            /> */}
              <CommandDescription
                text="Technical Skills"
                time={100}
                setStage={setStage}
                stage={1}
              />
            </div>
          )}
          {/* Skills */}
          <div className="w-[80%] grid grid-cols-8 gap-5 items-center flex-wrap mx-auto mt-[80px] mb-[80px]">
            {technicalSkills.map((skill, idx) => (
              <motion.div
                initial={{ y: -1, scale: 0.99, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 * idx, duration: 0.5 }}
                key={{ idx }}
                className="flex items-center flex-col gap-2 bg-transparent border-[#164d56] border-[2px] rounded-[8px] col-span-1 p-1 hover:bg-[#15202b] duration-[600ms]"
              >
                {skill.icon}
                <p>{skill.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Learning */}
        <div ref={learningRef} className="h-[50vh] mb-[40px]">
          {stage > -1 && (
            <div className="flex items-center gap-1">
              <span onClick={() => scrollSection(hobbiesRef)}>
                <MdOutlineKeyboardDoubleArrowRight />
              </span>
              <CommandDescription
                text="Learning"
                time={100}
                setStage={setStage}
                stage={1}
              />
            </div>
          )}
          {/* -- */}
          <motion.div
            variants={{
              visible: {},
            }}
            className="w-[80%]  mt-[80px] grid grid-cols-8 gap-5 items-center flex-wrap mx-auto mb-[20px]"
          >
            {newSkills.map((skill, idx) => (
              <motion.div
                initial={{ y: -1, scale: 0.99, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 * idx, duration: 0.5 }}
                key={{ idx }}
                className="flex items-center flex-col gap-2 bg-transparent border-[#164d56] border-[2px] rounded-[8px] col-span-1 p-1  hover:bg-[#15202b] duration-[600ms]"
              >
                {skill.icon}
                <p className="text-center">{skill.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Hobbies */}

        <div ref={hobbiesRef} className="h-[42vh] mb-[20px]">
          {stage > -1 && (
            <div className="flex items-center gap-1">
              <span onClick={() => scrollSection(interestsRef)}>
                <MdOutlineKeyboardDoubleArrowRight />
              </span>
              <CommandDescription
                text="Hobbies"
                time={100}
                setStage={setStage}
                stage={1}
              />
            </div>
          )}
          {/* -- */}
          <div className="w-[80%]  mt-[80px] grid grid-cols-8 gap-5 items-center flex-wrap mx-auto">
            {hobbies.map((hobby, idx) => (
              <motion.div
                initial={{ y: -1, scale: 0.99, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 * idx, duration: 0.5 }}
                key={{ idx }}
                className="flex items-center flex-col gap-2 bg-transparent border-[#164d56] border-[2px] rounded-[8px] col-span-1 p-1  hover:bg-[#15202b] duration-[600ms]"
              >
                {hobby.icon}
                <p className="text-center">{hobby.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div ref={interestsRef} className="h-[70vh]">
          {stage > -1 && (
            <div className="flex items-center gap-1">
              <span
                onClick={() =>
                  skillContainer.scroll({
                    top: 0,
                    behavior: "smooth",
                  })
                }
              >
                {" "}
                <MdOutlineKeyboardDoubleArrowRight />
              </span>
              {/* <Typewriter
            text="Skills"
            duration={50}
            setStage={setStage}
            whatStage={1}
          /> */}
              <CommandDescription
                text="Interests"
                time={100}
                setStage={setStage}
                stage={1}
              />
            </div>
          )}
          {/* Skills */}
          <div className="w-[80%]  mt-[80px] mb-[80px] grid grid-cols-8 gap-5 items-center flex-wrap mx-auto">
            {Interests.map((skill, idx) => (
              <motion.div
                initial={{ y: -1, scale: 0.99, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 * idx, duration: 0.5 }}
                key={{ idx }}
                className="flex items-center flex-col gap-2 bg-transparent border-[#164d56] border-[2px] rounded-[8px] col-span-1 p-1  hover:bg-[#15202b] duration-[600ms]"
              >
                {skill.icon}
                <p className="text-center">{skill.label}</p>
              </motion.div>
            ))}
          </div>
          <CommandInput />
        </div>
      </div>
    </MainLayout>
  );
};

const technicalSkills = [
  {
    icon: <ReactJs />,
    label: "React.Js",
  },
  {
    icon: <MongoDB />,
    label: "MongoDB",
  },

  {
    icon: <NodeJs />,
    label: "Node.Js",
  },
  {
    icon: <Tailwind />,
    label: "Tailwind",
  },
  {
    icon: (
      <LottiePlayer link="https://assets4.lottiefiles.com/packages/lf20_5EI9XwtboP.json" />
    ),
    label: "Github",
  },

  {
    icon: <Html />,
    label: "HTML",
  },
  {
    icon: <Css />,
    label: "CSS",
  },
  {
    icon: <Js />,
    label: "Javascript",
  },

  {
    icon: <NextJs />,
    label: "Next.Js",
  },

  {
    icon: <Git />,
    label: "Git",
  },

  {
    icon: <Mui />,
    label: "MUI",
  },
  {
    icon: <MySql />,
    label: "MySQL",
  },
  {
    icon: <FramerMotion />,
    label: "Framer",
  },
  {
    icon: (
      <LottiePlayer link="https://assets6.lottiefiles.com/packages/lf20_xscp5zed.json" />
    ),
    label: "GSAP",
  },
  {
    icon: <Bootstrap />,
    label: "Bootstrap",
  },
];

const Interests = [
  {
    icon: (
      <LottiePlayer link="https://assets5.lottiefiles.com/packages/lf20_xzfu015e.json" />
    ),
    label: "After Effect",
  },
  {
    icon: (
      <LottiePlayer link="https://assets5.lottiefiles.com/packages/lf20_ydpjd0ig.json" />
    ),
    label: "Photoshop",
  },
  {
    icon: (
      <LottiePlayer link="https://assets5.lottiefiles.com/packages/lf20_j2d6owpx.json" />
    ),
    label: "Illustrator",
  },
  {
    icon: (
      <LottiePlayer link="https://assets2.lottiefiles.com/packages/lf20_vodhtbe8.json" />
    ),
    label: "Priemere Pro",
  },
  {
    icon: <Blender />,
    label: "Blender",
  },
  // {
  //   icon: (
  //     <LottiePlayer link="https://assets1.lottiefiles.com/packages/lf20_ops69lar.json" />
  //   ),
  //   label: "?",
  // },
  {
    icon: <Prisma />,
    label: "Prisma",
  },
  {
    icon: <Python />,
    label: "Python",
  },
  {
    icon: (
      <LottiePlayer link="https://assets7.lottiefiles.com/datafiles/fab7172a9302d416bcdb8ac7e1c71123/data.json" />
    ),
    label: "React Native",
  },
  // {
  //   icon: (
  //     <LottiePlayer link="https://assets1.lottiefiles.com/packages/lf20_mwhmbyym.json" />
  //   ),
  //   label: "?",
  // },
];

const hobbies = [
  {
    icon: (
      <LottiePlayer link="https://assets4.lottiefiles.com/packages/lf20_3CIXby3tOb.json" />
    ),
    label: "Coding",
  },
  {
    icon: (
      <LottiePlayer link="https://assets1.lottiefiles.com/packages/lf20_5gkEN24YTZ.json" />
    ),
    label: "Astronomy",
  },

  {
    icon: (
      <LottiePlayer link="https://assets4.lottiefiles.com/packages/lf20_au98facn.json" />
    ),
    label: "Science",
  },
  {
    icon: (
      <LottiePlayer link="https://assets7.lottiefiles.com/packages/lf20_EJoCoCM84n.json" />
    ),
    label: "Football",
  },
  {
    icon: (
      <LottiePlayer link="https://assets3.lottiefiles.com/packages/lf20_4L6JjAIiVL.json" />
    ),
    label: "Cooking",
  },

  {
    icon: (
      <LottiePlayer link="https://assets9.lottiefiles.com/packages/lf20_ueIPoNUkNO.json" />
    ),
    label: "Anime",
  },
  {
    icon: (
      <LottiePlayer link="https://assets6.lottiefiles.com/packages/lf20_rCn8mirl9J.json" />
    ),
    label: "Gaming",
  },
];

const newSkills = [
  {
    icon: (
      <LottiePlayer link="https://assets2.lottiefiles.com/packages/lf20_d6bmcxah.json" />
    ),
    label: "Flutter",
  },
  {
    icon: <NestJs />,
    label: "Nest.Js",
  },
  {
    icon: <FramerMotion />,
    label: "Framer",
  },
  {
    icon: (
      <LottiePlayer link="https://assets6.lottiefiles.com/packages/lf20_xscp5zed.json" />
    ),
    label: "GSAP",
  },
];
export default Skilss;
