import React from "react";
import { useState } from "react";
import CommandDescription from "../help/CommandDescription";

const GuideCommand = () => {
  const [stage, setStage] = useState(0);
  return (
    <div className="flex items-center">
      {" "}
      {stage > -1 && (
        <CommandDescription
          text="Type 'help' + "
          time={650}
          setStage={setStage}
          stage={1}
        />
      )}
      {stage > 0 && (
        <CommandDescription
          style="border-[1.5px] border-[#bbb] p-[1px_3px] ms-[8px] me-[10px] text-[12px] font-medium tracking-[0.05rem]"
          text="ENTER"
          time={200}
          setStage={setStage}
          stage={2}
        />
      )}
      {stage > 1 && (
        <CommandDescription
          style=""
          text=" -- for available commands. "
          time={200}
          setStage={setStage}
          stage={3}
        />
      )}
    </div>
  );
};

export default GuideCommand;
