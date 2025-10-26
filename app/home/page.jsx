"use client";
// import { useCommand } from "@/context/command";
import Image from "next/image";
import MainLayout from "../component/MainLayout";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import Typewriter from "../component/typewriter";
import { useEffect, useState } from "react";
import CommandInput from "../component/CommandInput";

export default function Home() {
  const [stage, setStage] = useState(0);
  useEffect(() => {}, []);

  return (
    <main>
      <MainLayout>
        <div className="flex flex-col gap-6">
          {/* stage 1 */}
          {stage > -1 && (
            <div className="flex items-center gap-1">
              <MdOutlineKeyboardDoubleArrowRight />
              <Typewriter
                text="Home"
                duration={50}
                setStage={setStage}
                whatStage={1}
              />
            </div>
          )}

          {/* stage 2 */}

          {stage > 0 && (
            <div className="flex items-center gap-1">
              <Typewriter
                text="A Fun experiment for displaying more info about me and my work I introduce"
                duration={35}
                setStage={setStage}
                whatStage={2}
              />
            </div>
          )}

          {/* Stage 3 */}
          {stage > 1 && (
            <div className="flex gap-2 items-center">
              <div className="flex items-center gap-1">
                <Typewriter
                  text="I wish you an enjoyable experiment."
                  duration={35}
                  setStage={setStage}
                  whatStage={3}
                />
              </div>
              <div>
                {stage > 2 && (
                  <Typewriter
                    text="Dulguun Bat-Erdene"
                    color="text-[#17a2b8]"
                    fontStyle="italic"
                    duration={35}
                    setStage={setStage}
                    whatStage={4}
                  />
                )}
              </div>
            </div>
          )}

          <div className="flex items-center">
            {/* Stage 4 */}
            {stage > 3 && (
              <div className="flex items-center gap-1">
                <Typewriter
                  text="Type a 'help' + "
                  duration={35}
                  setStage={setStage}
                  whatStage={5}
                />
              </div>
            )}
            {stage > 4 && (
              <div className="flex items-center gap-1">
                <Typewriter
                  text="ENTER "
                  border="border-[1px] border-white p-[2px_3px] mx-2 text-[12px]"
                  duration={35}
                  setStage={setStage}
                  whatStage={6}
                />
              </div>
            )}
            {stage > 5 && (
              <div className="flex items-center gap-1">
                <Typewriter
                  text=" -- for avalaible commands. "
                  border="border-1 border-black"
                  duration={35}
                  setStage={setStage}
                  whatStage={7}
                />
              </div>
            )}
          </div>
          {stage > 6 && <CommandInput />}
        </div>
      </MainLayout>
    </main>
  );
}
