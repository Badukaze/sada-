import React, { useEffect } from "react";
import { motion } from "framer-motion";
// import { ourLinksData } from "@/data/intro-home/ourLinks";

import { GiftLabSocialLink } from "./GiftlabSocialLink";
import { links } from "../../data/links";
// import { setTimeout } from "timers/promises";

const GiftLabSocialLinks = ({ bgColor, textColor, setStage }) => {
  useEffect(() => {
    setTimeout(() => {
      setStage(6);
    }, 800);
  }, []);
  return (
    <div className=" flex flex-col gap-2">
      <div className="flex gap-2">
        {links.map((link, idx) => (
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 * idx, duration: 0.25 }}
            key={{ idx }}
          >
            <GiftLabSocialLink
              icon={link.icon}
              href={link.href}
              bgColor={bgColor}
              textColor={textColor}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GiftLabSocialLinks;
