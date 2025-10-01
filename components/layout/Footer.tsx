import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import {
  IconBrandFacebook,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandX,
} from "@tabler/icons-react";

type BottomFooterItem = {
  icon: React.ReactNode;
  href: string;
};

const FooterLinks = ["shop", "free", "about", "blog"];

const BottomFooterItems: BottomFooterItem[] = [
  {
    icon: <IconBrandFacebook />,
    href: "https://www.facebook.com/",
  },
  {
    icon: <IconBrandX />,
    href: "https://x.com",
  },
  {
    icon: <IconBrandGithub />,
    href: "https://github.com/",
  },
  {
    icon: <IconBrandInstagram />,
    href: "https://www.instagram.com/",
  },
];

const Footer = () => {
  return (
    <footer className="flex md:flex-row flex-col justify-between w-full min-h-[30vh] mt-30">
      <div className="flex-1 justify-between h-full">
        <h1 className="text-5xl">Design, better.</h1>
        <input type="text" className="w-full outline-0 mt-30 pb-5 border-b placeholder:text-xl placeholder:text-black" placeholder="Enter Your Email" />
      </div>
      <div className="flex-1 ">
        <div className="flex flex-col   gap-2 items-end w-full  text-right h-full">
          <div className="flex md:flex-col md:gap-1 gap-5">
            {FooterLinks.map((itm,idx)=>(
            <Link
            key={idx}
            href={"/login"}
            className={cn(
              "text-2xl capitalize inline-block relative overflow-hidden w-full group/login"
            )}
          >
            <span
              className={cn(
                "inline-block relative overflow-hidden",
                "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-black",
                "group-hover/login:after:w-full",
                "after:transition-all after:duration-200 after:ease-out"
              )}
            >
              {itm}
            </span>
          </Link>
          ))}
          </div>
          <div className="flex gap-3 mt-10">
            {BottomFooterItems.map((itm, idx) => (
              <a
                key={idx}
                href={itm.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                {itm.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
