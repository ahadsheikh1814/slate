"use client";
import React, { useState } from "react";
import {
  IconAlignLeft,
  IconBrandFacebook,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandX,
  IconSearch,
  IconShoppingBag,
  IconX,
} from "@tabler/icons-react";
import Link from "next/link";
import { AnimatePresence, easeInOut, motion } from "motion/react";
import { cn } from "@/lib/utils";

type AsideFooterItem = {
  icon: React.ReactNode;
  href: string;
};

const AsideLinks = ["shop", "free", "about", "blog"];
const AsideFooterItems: AsideFooterItem[] = [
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

const Header = () => {
  const [isActive, setActive] = useState(false);
  return (
    <header className="w-full h-18">
      <Nav isActive={isActive} setActive={setActive} />
      <AnimatePresence>
      {!!isActive && <Aside isActive={isActive} setActive={setActive} />}
      </AnimatePresence>
    </header>
  );
};

export default Header;

const Nav = ({
  isActive,
  setActive,
}: {
  isActive: boolean;
  setActive: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <nav className="flex justify-between items-end h-full">
      <div>
        <button onClick={() => setActive(!isActive)} className="cursor-pointer">
          <IconAlignLeft />
        </button>
      </div>
      <div>
        <Link href={"/"} className="text-2xl ">
          Slate
        </Link>
      </div>
      <div className="flex gap-3 cursor-pointer">
        <IconShoppingBag />
        <IconSearch />
      </div>
    </nav>
  );
};

const Aside = ({
  isActive,
  setActive,
}: {
  isActive: boolean;
  setActive: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <motion.aside
      initial={{
        width: 0,
        opacity: 0.5,
      }}
      animate={{
        width: isActive ? "25vw" : "0px",
        opacity: 1,
      }}
      transition={{
        duration: 0.7,
        ease: easeInOut,
      }}
      exit={{
        width: 0,
        opacity: 0.5,
        transition: {
          duration: .3,
          ease: easeInOut,
        },
      }}
      className="h-screen bg-white z-50 shadow-xl w-[30vw] fixed left-0 top-0 p-10"
    >
      <motion.button
      initial={{
        y:20,
        opacity:0
      }}
      animate={{
        y:0,
        opacity:1
      }}
      exit={{
        y:10,
        opacity:0,
        transition:{
          duration:.1,
        ease:easeInOut,
        }
      }}
      transition={{
        duration:.3,
        delay:.5,
        ease:easeInOut,
      }}
        onClick={() => setActive(false)}
        className="block pb-5 cursor-pointer"
      >
        <IconX className="size-8 text-neutral-700" />
      </motion.button>
      <motion.div
      initial={{
        x:20,
        opacity:0
      }}
      animate={{
        x:0,
        opacity:1
      }}
      exit={{
        x:10,
        opacity:0,
        transition:{
          duration:.1,
        ease:easeInOut,
        }
      }}
      transition={{
        duration:.3,
        delay:.5,
        ease:easeInOut,
      }}
      className="flex flex-col mt-10 relative w-full">
        {AsideLinks.map((itm, idx) => (
          <Link
            href={`/${itm}`}
            key={idx}
            className={cn(
              "text-3xl capitalize inline-block relative overflow-hidden w-full h-14 group"
            )}
          >
            <span
              className={cn(
                "inline-block relative overflow-hidden",
                "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-black",
                "group-hover:after:w-full",
                "after:transition-all after:duration-200 after:ease-out"
              )}
            >
              {itm}
            </span>
          </Link>
        ))}
        <Link
          href={"/contact"}
          className={cn(
            "text-3xl capitalize inline-block relative overflow-hidden w-full h-14 opacity-0 group/contact",
            "hover:opacity-100",
            "transition-opacity duration-100 ease-in-out"
          )}
        >
          <span
            className={cn(
              "inline-block relative overflow-hidden",
              "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-black",
              "group-hover/contact:after:w-full",
              "after:transition-all after:duration-200 after:ease-out"
            )}
          >
            contact
          </span>
        </Link>

        <Link
          href={"/login"}
          className={cn(
            "text-lg capitalize inline-block relative overflow-hidden w-full h-14 group/login mt-10"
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
            Login
          </span>
        </Link>
      </motion.div>
      <motion.div
      initial={{
        y:20,
        opacity:0
      }}
      animate={{
        y:0,
        opacity:1
      }}
      exit={{
        y:10,
        opacity:0,
        transition:{
          duration:.1,
        ease:easeInOut,
        }
      }}
      transition={{
        duration:.3,
        delay:.5,
        ease:easeInOut,
      }}
      className="absolute bottom-[130px]">
        <div className="flex gap-3">
          {AsideFooterItems.map((itm, idx) => (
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
      </motion.div>
    </motion.aside>
  );
};
