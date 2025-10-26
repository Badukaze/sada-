"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, spring } from "framer-motion";
import MainLayout from "../component/MainLayout";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import Typewriter from "../component/typewriter";
import CommandDescription from "./CommandDescription";
import CommandInput from "../component/CommandInput";

const Help = () => {
  const [stage, setStage] = useState(0);
  return (
    <MainLayout>
      {stage > -1 && (
        <div className="flex items-center gap-1">
          <MdOutlineKeyboardDoubleArrowRight />
          <Typewriter
            text="Help"
            duration={50}
            setStage={setStage}
            whatStage={1}
          />
        </div>
      )}

      <div className="flex items-center">
        {stage > 0 && (
          <CommandDescription
            setStage={setStage}
            text="Type [ command ] + "
            stage={2}
            time={400}
          />
        )}
        {"  "}
        {stage > 1 && (
          <CommandDescription
            setStage={setStage}
            text=" ENTER"
            stage={3}
            style="border-[#bbb] border-[1.5px] text-[12px] font-medium p-[1px_4px] ms-[8px] "
            time={250}
          />
        )}
      </div>

      {/* home */}
      {stage > 2 && (
        <CommandDescription
          setStage={setStage}
          text="'home' -- Displays Greetings."
          stage={4}
          time={550}
        />
      )}
      {stage > 3 && (
        <CommandDescription
          setStage={setStage}
          text="'about' -- Displays more information about me."
          stage={5}
          time={1000}
        />
      )}
      {stage > 4 && (
        <CommandDescription
          setStage={setStage}
          text="'projects' -- Displays some of my past projects."
          stage={6}
          time={1000}
        />
      )}
      {stage > 5 && (
        <CommandDescription
          setStage={setStage}
          text="'skills' -- Displays areas of my experience."
          stage={7}
          time={800}
        />
      )}
      {stage > 6 && (
        <CommandDescription
          setStage={setStage}
          text="'help' -- Displays this list."
          stage={8}
          time={600}
        />
      )}
      {stage > 7 && (
        <CommandDescription
          setStage={setStage}
          text="'contact' -- Displays form to contact me."
          stage={9}
          time={800}
        />
      )}
      {stage > 8 && (
        <CommandDescription
          setStage={setStage}
          text="'comment' -- Displays comment form."
          stage={10}
          time={800}
        />
      )}
      {stage > 9 && <CommandInput />}
    </MainLayout>
  );
};

const commands = [
  {
    text: "'home' -- Displays Greetings.",
    time: 400,
    style: "",
    stage: 4,
  },
  {
    text: "'about' -- Displays more information about me.",
    time: 400,
    style: "",
    stage: 5,
  },
  {
    text: "'projects' -- Displays some of my past projects.",
    time: 400,
    style: "",
    stage: 6,
  },
  {
    text: "'skills' -- Displays areas of my experience.",
    time: 400,
    style: "",
    stage: 7,
  },
  {
    text: "'help' -- Displays this list.",
    time: 400,
    style: "",
    stage: 8,
  },
  {
    text: "'contact' -- Displays form to contact me.",
    time: 400,
    style: "",
    stage: 9,
  },
];
export default Help;
