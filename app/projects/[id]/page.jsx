"use client";
import React, { useEffect, useState } from "react";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import MainLayout from "../../component/MainLayout";
import CommandDescription from "../../help/CommandDescription";
import TechniqueBtn from "../techniqueBtn";
import { motion } from "framer-motion";
import LottiePlayer from "../../component/lottiefile-animator/index";
import CommandInput from "../../component/CommandInput";
const DescriptionPage = ({ searchParams }) => {
  useEffect(() => {
    // setStage(4);
  }, []);
  const { title, category, description, productLink } = searchParams;
  console.log({ searchParams });

  const [stage, setStage] = useState(0);
  return (
    <MainLayout>
      <div className="flex flex-col gap-3 overflow-y-scroll">
        {stage > -1 && (
          <div className="flex items-center gap-1 pt-[15px] ">
            {/* <span>
              {" "}
              <MdOutlineKeyboardDoubleArrowRight />
            </span> */}
            <CommandDescription
              style="text-[34px]"
              text={title}
              time={100}
              setStage={setStage}
              stage={1}
            />
          </div>
        )}
        {stage > 0 && (
          <div className="flex items-center gap-1 ">
            <CommandDescription
              style="14px font-mono"
              text={description}
              time={100}
              setStage={setStage}
              stage={2}
            />
          </div>
        )}
      </div>

      {stage > 1 && (
        <div className="flex flex-col gap-3 ">
          <CommandDescription
            style="14px tracking-[0.06rem]"
            text="Techniques Used"
            time={400}
            setStage={setStage}
            stage={3}
          />
          {stage > 2 && (
            <div className="flex gap-3">
              {category.map((categorye, idx) => (
                <motion.div
                  initial={{
                    y: -10,
                    opacity: 0,
                    scale: 0.9,
                    transformOrigin: "center",
                  }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 * idx, duration: 0.25 }}
                  key={{ idx }}
                >
                  <TechniqueBtn key={idx} category={categorye} idx={idx} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}
      {stage > 2 && (
        <div className="flex flex-col gap-3 ">
          <CommandDescription
            style="14px tracking-[0.06rem]"
            text="For demo, please watch the video in below"
            time={1100}
            setStage={setStage}
            stage={4}
          />
          {stage > 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "backOut" }}
              className="w-[80%] border-4 mx-auto h-[40vh] gap-2 border-[#15202b] flex justify-center flex-col my-[20px] bg-[#15202b] items-center"
            >
              <CommandDescription
                style="text-[32px] tracking-[0.06rem]"
                text="It will be posted early next month . . ."
                time={800}
                setStage={setStage}
                stage={5}
              />
              {stage > 4 && (
                <>
                  {" "}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.8 }}
                      className="flex items-start"
                    >
                      <LottiePlayer link="https://assets2.lottiefiles.com/packages/lf20_scwfqvxa.json" />
                    </motion.div>
                    <motion.div
                      initial={{ x: 20, opacity: 0, scale: 0.8, scale: 0.6 }}
                      animate={{ x: 0, opacity: 1, scale: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 1, ease: "backOut" }}
                      className="flex items-start"
                    >
                      <LottiePlayer link="https://assets1.lottiefiles.com/packages/lf20_fN91t3YtTf.json" />
                    </motion.div>
                  </motion.div>
                </>
              )}
            </motion.div>
          )}
        </div>
      )}
      {stage > 4 && <CommandInput />}
    </MainLayout>
  );
};

export default DescriptionPage;
