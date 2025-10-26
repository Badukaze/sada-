"use client";
import React, { useState } from "react";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import MainLayout from "../component/MainLayout";
import CommandDescription from "../help/CommandDescription";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SuccessfulAlert from "../component/lottiefile-animator/reactNative";
import CommandInput from "../component/CommandInput";
import GuideCommand from "../component/GuideCommand";

const Contact = () => {
  const [stage, setStage] = useState(0);
  const [message, setMessage] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });

  const [updated, setUpdated] = useState("");

  const handleChange = (event) => {
    let obj = {};
    obj[event.target.name] = event.target.value;
    setMessage({ ...message, ...obj });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      setStage(stage + 1);
      setUpdated(message);
      if (stage === 13) {
        emailjs
          .send(
            "service_vktdi2b",
            "template_hg62dip",
            message,
            "FuUK2ZUhSKr7d7I94"
          )
          .then(
            function (res) {
              toast("Your message was successfully sent dude✨", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
              });
            },
            function (err) {
              console.log("gg");
              toast.error("GG!", {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
              });
            }
          );
      }
    }
  };
  return (
    <MainLayout>
      {stage > -1 && (
        <div className="flex items-center gap-1 pt-[10px]">
          <span>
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
            text="Contact"
            time={200}
            setStage={setStage}
            stage={1}
          />
        </div>
      )}

      {stage > 0 && stage < 14 && (
        <CommandDescription
          text="Send a message to me"
          time={300}
          setStage={setStage}
          stage={2}
        />
      )}

      <div className="flex items-center">
        {stage < 6 && stage > 1 && (
          <CommandDescription
            text="At the first, type your name + "
            time={650}
            setStage={setStage}
            stage={3}
          />
        )}

        {stage < 6 && stage > 2 && (
          <CommandDescription
            style="border-[1.5px] border-[#bbb] p-[1px_3px] ms-[8px] text-[12px] font-medium tracking-[0.05rem]"
            text="ENTER"
            time={200}
            setStage={setStage}
            stage={4}
          />
        )}

        {stage > 3 && stage < 6 && (
          <CommandDescription
            style="w-[3px] h-[3px] rounded-full bg-[#bbb] self-end ms-[4px]"
            text=""
            time={200}
            setStage={setStage}
            stage={5}
          />
        )}

        {/* EMAIl */}
        {stage > 5 && stage < 10 && (
          <CommandDescription
            text="Then, type your email + "
            time={650}
            setStage={setStage}
            stage={7}
          />
        )}

        {stage > 6 && stage < 10 && (
          <CommandDescription
            style="border-[1.5px] border-[#bbb] p-[1px_3px] ms-[8px] text-[12px] font-medium tracking-[0.05rem]"
            text="ENTER"
            time={200}
            setStage={setStage}
            stage={8}
          />
        )}

        {stage > 7 && stage < 10 && (
          <CommandDescription
            style="w-[3px] h-[3px] rounded-full bg-[#bbb] self-end ms-[4px]"
            text=""
            time={200}
            setStage={setStage}
            stage={9}
          />
        )}

        {/* Message */}
        {stage > 9 && stage < 14 && (
          <CommandDescription
            text="Finally, type your message + "
            time={650}
            setStage={setStage}
            stage={11}
          />
        )}

        {stage > 10 && stage < 14 && (
          <CommandDescription
            style="border-[1.5px] border-[#bbb] p-[1px_3px] ms-[8px] text-[12px] font-medium tracking-[0.05rem]"
            text="ENTER"
            time={200}
            setStage={setStage}
            stage={12}
          />
        )}

        {stage > 11 && stage < 14 && (
          <CommandDescription
            style="w-[3px] h-[3px] rounded-full bg-[#bbb] self-end ms-[4px]"
            text=""
            time={200}
            setStage={setStage}
            stage={13}
          />
        )}
      </div>
      <div className="flex items-center gap-2 w-full">
        {stage > 4 && stage < 6 && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1 w-full"
          >
            <p className="tracking-[0.06rem] font-medium">dulguun:/$</p>
            <input
              className="bg-transparent outline-none w-full"
              name="user_name"
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
          </motion.div>
        )}
        {stage > 5 && stage < 10 && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1 w-full"
          >
            <p className="tracking-[0.06rem] font-medium">dulguun:/$</p>

            <input
              className="bg-transparent outline-none w-full"
              name="user_email"
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
          </motion.div>
        )}
        {stage > 9 && stage < 14 && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1 w-full"
          >
            <p className="tracking-[0.06rem] font-medium">dulguun:/$</p>

            <input
              className="bg-transparent outline-none w-full"
              name="message"
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
          </motion.div>
        )}
        <ToastContainer />
      </div>
      {stage > 13 && (
        <div className="flex flex-col gap-3">
          <SuccessfulAlert />
          <GuideCommand />
          <CommandInput />
        </div>
      )}
    </MainLayout>
  );
};

export default Contact;
