"use client";
import React, { useEffect, useState } from "react";
import LottiePlayer from "../component/lottiefile-animator";
import MainLayout from "../component/MainLayout";
import CommandDescription from "../help/CommandDescription";
import PageNotFoundAnimation from "../component/lottiefile-animator/404-animation";
import CommandInput from "../component/CommandInput";

const page = () => {
  const [stage, setStage] = useState(0);
  // const [stage, setStage] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      setStage(1);
    }, 400);
  }, []);
  return (
    <MainLayout>
      <div className="flex justify-center items-center flex-col w-full">
        <CommandDescription
          text="Command Not Found . . ."
          setStage={setStage}
          style="text-[32px]"
        />

        <PageNotFoundAnimation />
      </div>
      {stage > 0 && <CommandInput />}
    </MainLayout>
  );
};

export default page;
