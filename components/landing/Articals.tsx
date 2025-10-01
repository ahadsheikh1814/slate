"use client";
import React from "react";
import { easeInOut, motion } from "motion/react";
import ArticalCards from "../ArticalCards";

const Articals = () => {
  return (
    <div className="w-full mt-20">
      <motion.h1
        transition={{
          duration: 0.3,
          delay: 0.1,
          ease: easeInOut,
        }}
        whileInView={{
          y: 0,
          opacity: 1,
        }}
        initial={{
          y: 20,
          opacity: 0,
        }}
        className="text-4xl font-normal tracking-tight capitalize"
      >
        Latest Articels
      </motion.h1>
        <div className="flex gap-15 my-20 flex-wrap">
          <ArticalCards
            src="https://i.pinimg.com/736x/d0/3c/04/d03c048b16d2e1d9b86fe2d15107919b.jpg"
            title="Arranca #Foros2019 “Identities” en UIC Barcelona School of Architecture"
            date="Jun 12, 2023"
          />
          <ArticalCards
            src="https://i.pinimg.com/736x/1e/a3/29/1ea32998d7989447355ec073e7af5c82.jpg"
            title="Arranca #Foros2019 “Identities” en UIC Barcelona School of Architecture"
            date="Jun 12, 2023"
          />
          <ArticalCards
            src="https://i.pinimg.com/736x/60/13/89/601389202ad8adecbbdb2257a704e560.jpg"
            title="Arranca #Foros2019 “Identities” en UIC Barcelona School of Architecture"
            date="Jun 12, 2023"
          />
          <ArticalCards
            src="https://i.pinimg.com/736x/42/09/3f/42093f822a1288ed2e345775da2b6f54.jpg"
            title="Arranca #Foros2019 “Identities” en UIC Barcelona School of Architecture"
            date="Jun 12, 2023"
          />
        </div>
    </div>
  );
};

export default Articals;
