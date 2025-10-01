import Image from "next/image";
import React from "react";

type ArticalCardProps = {
  src: string;
  date: string;
  title: string;
};

const ArticalCards = (props: ArticalCardProps) => {
  return (
    <div className="w-80 h-96 cursor-pointer group relative">
      <div className="w-full h-80 overflow-hidden relative">
        <Image
          src={props.src}
          alt={props.title}
          width={500}
          height={500}
          className="h-full w-full object-cover absolute inset-0 transition-all duration-300 ease-in-out group-hover:scale-110"
        />
      </div>
      <div className="mt-3 px-2">
        <h3 className="text-base font-medium text-gray-800">{props.title}</h3>
        <p className="text-lg font-semibold text-gray-900 mt-1">{props.date}</p>
      </div>
    </div>
  );
};

export default ArticalCards;
