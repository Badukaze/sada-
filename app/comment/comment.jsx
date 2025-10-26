import React from "react";

const Comment = ({ position, comment }) => {
  return (
    <div className={`flex items-center gap-3 `}>
      {position == "left" && (
        <img
          className={`w-[40px] h-[40px] rounded-full object-cover mb-auto`}
          src={comment.profileImg}
          alt=""
        />
      )}
      <div>
        <p
          className={`tracking-[0.025rem] ${
            position == "right" ? "text-end" : "text-start"
          } w-full`}
        >
          {comment.name}
        </p>
        <p className="font-mono tracking-[0.02rem] ">{comment.comment}</p>
      </div>
      {position == "right" && (
        <img
          className="w-[40px] h-[40px] rounded-full object-cover"
          src={comment.profileImg}
          alt=""
        />
      )}
    </div>
  );
};

export default Comment;
