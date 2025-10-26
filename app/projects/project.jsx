import React from "react";
import { Roboto_Mono } from "next/font/google";
import Link from "next/link";
import TechniqueBtn from "./techniqueBtn";

const font = Roboto_Mono({
  weight: ["400", "300", "100", "200", "500", "600"],
  style: ["normal"],
  display: "swap",
  subsets: ["latin"],
});

const ProjectCart = ({ project }) => {
  const { title, description, category, postImg, id } = project;

  return (
    // <Link href={{pathname : `/projects/${id}`, query : {project}}>
    <Link href={{ pathname: `/projects/${id}`, query: { ...project } }}>
      <div className="group flex flex-col h-[400px]  bg-[rgba(0,0,0,0.2)] shadow-[-13px_13px_20px_1px_rgba(0,0,0,0.4)] ">
        <div className="h-[50%]">
          <img
            className="scale-[0.85] group-hover:scale-[0.9] group-hover:rotate-[2deg] duration-300 origin-bottom w-full h-full object-cover"
            src={postImg}
            alt=""
          />
        </div>
        {/* Card Body */}
        <div className="h-[50%] p-[15px] flex flex-col justify-between">
          <div>
            <p className="text-white text-[1rem] font-light tracking-[0.045rem]">
              {title}
            </p>
            <p
              className={`${font.className} text-[#4b5156] text-[13.5px] pe-[5px] text-left my-[20px]  `}
            >
              {description}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {/* Technique */}
            {category.map((categorye, idx) => {
              return idx < 2 ? (
                <TechniqueBtn key={idx} category={categorye} idx={idx} />
              ) : idx === 2 ? (
                <TechniqueBtn key={idx} category="More..." idx={idx} />
              ) : (
                ""
              );
              // if (idx < 2) {
              //   return <TechniqueBtn category={categorye} />;
              // } else if (idx === 2) {
              //   return <TechniqueBtn category="More..." />;
              // } else {
              //   return "";
              // }
            })}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCart;
