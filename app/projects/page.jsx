"use client";
import React, { useState } from "react";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import MainLayout from "../component/MainLayout";
import CommandDescription from "../help/CommandDescription";
import { Roboto_Mono } from "next/font/google";
import ProjectCart from "./project";
import { usePosts } from "../../context/posts";
// import { categoryListInfo } from "../../data/category";
import { FiChevronDown, FiChevronsDown } from "react-icons/fi";

import { AnimatePresence, motion } from "framer-motion";
import { BiChevronsDown } from "react-icons/bi";
import { posts } from "../../data/posts";
import CommandInput from "../component/CommandInput";

const font = Roboto_Mono({
  weight: ["400", "300", "100", "200", "500", "600"],
  style: ["normal"],
  display: "swap",
  subsets: ["latin"],
});

const Projects = () => {
  const {
    // posts,
    filteredPosts,
    nextPage,
    prevPage,
    from,
    postsOfEachPage,
    totalPage,
    whatPage,
    setPage,
    paginateBy,
    setPaginateBy,
    categoryListInfoState,
    setSelectedTypeList,
    setSelectedCategoryList,
    // setFilteredPosts,
    setCategoryListInfoState,
    paginatedAndFilteredPosts,
    setFilteredPosts,
    count,
  } = usePosts();

  // console.log(aa);
  const [stage, setStage] = useState(0);
  const [isShowFilteredCategory, setIsShowFilteredCategory] = useState(false);
  const [isShowPaginationSetUpper, setIsShowPaginationSetUpper] =
    useState(false);
  const [postsBy, setPostsBy] = useState(15);
  const totalPageArray = new Array(totalPage).fill(0);

  const newArr = filteredPosts.filter(
    (posts, idx) => idx >= from && from + postsOfEachPage > idx
  );
  console.log(newArr);
  // console.log(filteredPosts);
  return (
    <MainLayout>
      {stage > -1 && (
        <div className="flex items-center gap-1 pt-[15px] ">
          <span>
            {" "}
            <MdOutlineKeyboardDoubleArrowRight />
          </span>
          <CommandDescription
            text="My Past Projects"
            time={100}
            setStage={setStage}
            stage={1}
          />
        </div>
      )}
      {stage > 0 && (
        <div className="overflow-y-scroll h-[100vh] relative">
          {/* Filter */}
          <div className="absolute flex flex-col gap-2">
            <motion.div
              onClick={() => setIsShowFilteredCategory(!isShowFilteredCategory)}
              className={`flex justify-start  ${
                isShowFilteredCategory ? "" : ""
              }`}
            >
              <motion.span layout className="flex justify-center items-center">
                <FiChevronsDown
                  style={{
                    rotate: isShowFilteredCategory ? `180deg` : "360deg",
                    transition: "0.4s",
                  }}
                />
                <span className="opacity-0">{"l"}</span>
              </motion.span>

              {/* filter by */}
              <AnimatePresence>
                {isShowFilteredCategory && (
                  <motion.div
                    exit={{ opacity: 0, transition: { duration: 0.5 } }}
                  >
                    <CommandDescription
                      time={300}
                      setStage={setStage}
                      stage={2}
                      text="Filter by"
                      className=" text-[12px]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Pagnination */}
            </motion.div>

            <AnimatePresence>
              {isShowFilteredCategory &&
                categoryListInfoState.map((categorye, idx) => (
                  <motion.div
                    // layout
                    onClick={() => {
                      setSelectedTypeList(categorye.title);

                      setSelectedCategoryList(categorye.title);
                      setFilteredPosts(posts);
                      // console.log(c);
                      setCategoryListInfoState(categorye.checked, idx);
                    }}
                    key={idx}
                    initial={{ opacity: 0, translateY: 15, scale: 0.1 * idx }}
                    animate={{ opacity: 1, translateY: 0, scale: 1 }}
                    exit={{
                      opacity: 0,
                      translateY: -10 * idx,
                      transition: {
                        delay: idx * 0.1,
                        duration: 0.5,
                      },
                    }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    className={`text-[12px] active:scale-[0.8] transition-[text] duration-300 ${
                      // console.log('first')
                      categorye.checked ? "text-[#f9004d] " : ""
                    }`}
                  >
                    {categorye.title}
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>

          {/* aa */}
          {/* Pagination */}

          <div className="absolute flex flex-col gap-2  right-4 ">
            <motion.div
              onClick={() =>
                setIsShowPaginationSetUpper(!isShowPaginationSetUpper)
              }
              className={`flex justify-end  ${
                isShowPaginationSetUpper ? "" : ""
              }`}
            >
              <motion.span layout className="flex justify-center items-center">
                {/* filter by */}
                {/* <AnimatePresence>
                  {isShowPaginationSetUpper && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.5 } }}
                    >
                      <CommandDescription
                        time={300}
                        setStage={setStage}
                        stage={6}
                        text="Filter by"
                        className=" text-[12px]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence> */}
                <FiChevronsDown
                  style={{
                    rotate: isShowPaginationSetUpper ? `-180deg` : "-360deg",
                    transition: "0.4s",
                  }}
                />
                <span className="opacity-0">{"l"}</span>
              </motion.span>

              {/* Pagnination */}
            </motion.div>

            <AnimatePresence>
              {isShowPaginationSetUpper &&
                paginationCount.map((value, idx) => (
                  <motion.div
                    onClick={() => {
                      setPaginateBy(value.value);
                      setFilteredPosts(posts);
                      setPage(1);
                    }}
                    key={idx}
                    initial={{ opacity: 0, translateY: 15, scale: 0.1 * idx }}
                    animate={{ opacity: 1, translateY: 0, scale: 1 }}
                    exit={{
                      opacity: 0,
                      translateY: -10 * idx,
                      transition: {
                        delay: idx * 0.1,
                        duration: 0.5,
                      },
                    }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    className={`text-[12px] active:scale-[0.8] transition-[text] duration-300 flex justify-center items-center gap-1`}
                  >
                    <CommandDescription
                      text="Post by"
                      // text="My Past Projects"
                      time={100}
                      setStage={setStage}
                      stage={7}
                    />
                    {value.value}
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>

          {/* asdsada */}
          <div className="w-[80%] mx-auto grid grid-cols-3 gap-10  ">
            {/* single card */}
            {newArr.map((project, idx) => {
              // if (idx >= from && from + postsOfEachPage > idx) {
              return (
                <AnimatePresence key={idx}>
                  <motion.div
                    key={count}
                    initial={{ opacity: 0, scale: 0.8, rotateZ: 6 * idx }}
                    animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
                    // exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.4 * idx }}
                  >
                    <ProjectCart project={project} key={idx} />
                  </motion.div>
                </AnimatePresence>
              );
              // } else {
              //   return "";
              // }
            })}
          </div>
          {/* Pagination */}
          <div className="w-[50%] mx-auto py-[100px] flex items-center justify-center gap-2 relative">
            {/* Prev btn */}
            <div
              onClick={() => {
                prevPage();
                setFilteredPosts(posts);

                // setFilteredPosts(filteredPosts);
              }}
              className="bg-transparent border-[#17a2b8] text-[#17a2b8] border-[1.5px] rounded-[8px] p-2 "
            >
              Prev
            </div>
            {/* Sequence */}
            {totalPageArray.map((page, idx) => (
              <div
                onClick={() => {
                  setPage(idx + 1);

                  setFilteredPosts(posts);
                }}
                className={`${
                  whatPage == idx + 1
                    ? "bg-[#17a2b8] text-[#15202b]"
                    : "bg-transparent text-[#17a2b8] "
                } border-[#17a2b8] border-[1.5px] rounded-[8px] p-[10px_15px]`}
              >
                {idx + 1}
              </div>
            ))}

            {/* Next Btn */}
            <div
              onClick={() => {
                nextPage();
                // setFilteredPosts(filteredPosts);
                setFilteredPosts(posts);
                // paginatedAndFilteredPosts: state.filteredPosts;
              }}
              className="bg-transparent border-[#17a2b8] text-[#17a2b8] border-[1.5px] rounded-[8px] p-2 "
            >
              Next
            </div>
            <div className="absolute  top-[150px] left-[-50%] ">
              <CommandInput />
            </div>
          </div>

          {/* Input Command  */}
        </div>
      )}
    </MainLayout>
  );
};
const paginationCount = [
  {
    value: 3,
  },
  {
    value: 5,
  },
  {
    value: 10,
  },
  {
    value: 15,
  },
];
export default Projects;
