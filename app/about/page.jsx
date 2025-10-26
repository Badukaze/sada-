"use client";
import { AnimatePresence, motion, spring } from "framer-motion";
import React, { useEffect, useState } from "react";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import MainLayout from "../component/MainLayout";
import Typewriter from "../component/typewriter";
import GiftLabSocialLinks from "./GiftlabSocialLinks";
import ProfileImg from "./ProfileImg";
import BaduOppaUsername from "./BaduOppaUsername";
import AboutLayout from "./AboutLayout";
import FullName from "./FullName";
import InputCommand from "../component/CommandInput";
import CommandDescription from "../help/CommandDescription";

const About = () => {
  const [stage, setStage] = useState(0);
  // useEffect(() => {
  //   setTimeout(() => {
  //     setStage(0);
  //   }, 2500);
  // }, []);

  const spring = {
    type: "spring",
    stiffness: 700,
    damping: 30,
    duration: 1000,
    velocity: 0,
  };

  // console.log(baduOppaArr);
  return (
    <MainLayout>
      {/* stage 1 */}
      {stage > -1 && (
        <div className="flex items-center gap-1">
          <MdOutlineKeyboardDoubleArrowRight />
          <Typewriter
            text="About Me"
            duration={50}
            setStage={setStage}
            whatStage={1}
          />
        </div>
      )}

      {/* stage 2 */}
      <AnimatePresence>
        {stage > 0 && (
          <AboutLayout stage={stage} setStage={setStage}>
            {/* {setStage(2)} */}
            <div className="flex items-center flex-col gap-3">
              {stage > 1 && <ProfileImg setStage={setStage} />}

              {stage > 2 && <BaduOppaUsername setStage={setStage} />}

              {stage > 3 && <FullName setStage={setStage} />}

              {stage > 4 && (
                <GiftLabSocialLinks
                  setStage={setStage}
                  bgColor={"bg-[rgba(25,39,52,0.8)]"}
                />
              )}

              <div className="flex justify-start w-full ">
                {stage > 5 && (
                  // <Typewriter
                  //   duration={50}
                  //   whatStage={7}
                  //   setStage={setStage}
                  //   border="tracking-[0.08rem] leading-[1.8rem] overflow-y-scroll"
                  //   text="I'm a Software Engineer and Front-end Web and Mobile App Developer, I'm specialist in developing MERN Stack. I ensure that your website is mobile-friendly, and I find, fix, and prevent website performance issues that can impact the user experience. And I am always ready to face any challenging projects✨"
                  // />
                  <CommandDescription
                    stage={7}
                    setStage={setStage}
                    text="I'm a Software Engineer and Front-end Web and Mobile App Developer, I'm specialist in developing MERN Stack. I ensure that your website is mobile-friendly, and I find, fix, and prevent website performance issues that can impact the user experience. And I am always ready to face any challenging projects✨"
                  />
                )}
              </div>
            </div>
          </AboutLayout>
        )}
      </AnimatePresence>
      {stage > 6 && <InputCommand />}
    </MainLayout>
  );
};

export default About;
