"use client";
import React, { useState } from "react";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import MainLayout from "../component/MainLayout";
import CommandDescription from "../help/CommandDescription";
import Comment from "./comment";
import { motion } from "framer-motion";

const Comments = () => {
  const [stage, setStage] = useState(0);
  return (
    <MainLayout>
      {stage > -1 && (
        <div className="flex items-center gap-1 pt-[10px]">
          <span>
            {" "}
            <MdOutlineKeyboardDoubleArrowRight />
          </span>

          <CommandDescription
            text={`Comments ( ${commentsArr.length} )`}
            time={200}
            setStage={setStage}
            stage={1}
          />
        </div>
      )}
      {stage > 0 && (
        <div className="w-full flex flex-col">
          {commentsArr.map((comment, idx) => {
            return idx % 2 != 0 ? (
              <motion.div
                initial={{ opacity: 0, x: -60, y: -idx * 0.5 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 * idx }}
                className={`me-auto p-1 flex items-center gap-3 `}
              >
                <Comment comment={comment} position="left" />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 60, y: -idx * 0.5 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 * idx }}
                className={`ms-auto p-1`}
              >
                <Comment comment={comment} position="right" />
              </motion.div>
            );
          })}
        </div>
      )}
    </MainLayout>
  );
};

const commentsArr = [
  {
    name: "Nomin",
    comment: "Egchiin duu mundag bn",
    profileImg:
      "https://i.pinimg.com/564x/73/c2/41/73c241a1e8a7e9b85bd45885e27374c4.jpg",
  },
  {
    name: "Chiaki",
    comment: "七月にモンゴルに行くよ！",
    profileImg:
      "https://i.pinimg.com/564x/73/c2/41/73c241a1e8a7e9b85bd45885e27374c4.jpg",
  },
  {
    name: "Kyo",
    comment: "ごん君すごいね！早くバスケやろう！",
    profileImg:
      "https://i.pinimg.com/564x/73/c2/41/73c241a1e8a7e9b85bd45885e27374c4.jpg",
  },
  {
    name: "Bat-Erdene",
    comment: "Миний хүү гоё зүйл хийжээ.",
    profileImg:
      "https://i.pinimg.com/564x/73/c2/41/73c241a1e8a7e9b85bd45885e27374c4.jpg",
  },
  {
    name: "MobaZane",
    comment: "Nice developer we have!",
    profileImg:
      "https://i.pinimg.com/564x/73/c2/41/73c241a1e8a7e9b85bd45885e27374c4.jpg",
  },
];
export default Comments;
