"use client";
import { useEffect, useState } from "react";

const Typewriter = ({
  text,
  duration,
  setStage,
  whatStage,
  color,
  font,
  border,
  fontStyle,
  p,
}) => {
  const [typingText, setTypingText] = useState("");
  let curCharIndex = -1,
    arr = text.split("");

  useEffect(() => {
    let a = setInterval(() => {
      curCharIndex++;
      if (curCharIndex == text.length) {
        setStage(whatStage);
        return clearInterval(a);
      }
      return setTypingText((prev) => prev + arr[curCharIndex]);
    }, duration);
  }, []);
  return (
    <p
      className={`tracking-[0.045rem] w-full break-words ${color} ${fontStyle} ${border}`}
    >
      {typingText}
    </p>
  );
};

export default Typewriter;
