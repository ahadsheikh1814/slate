"use client";
import { cn } from '@/lib/utils'
import { IconArrowNarrowRight } from '@tabler/icons-react'
import { useMotionValueEvent, useScroll, motion, easeInOut } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import LinkElm from '../Link';

const textVariant = {
    initial: {
        y: 20,
        opacity: 0
    },
    animate: {
        y: 0,
        opacity: 1
    },
    exit: {
        y: 20,
        opacity: 0
    }
}

const Hero = () => {
  const [scrollValue, setScrollValue] = useState<number>(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrollValue(latest);
    console.log(latest);
  });

  return (
    <div className='flex flex-col md:flex-row relative overflow-hidden min-h-screen w-full'>
        <div className={cn(
            "z-10 bottom-[13vw] fixed left-4 md:left-40",
            scrollValue >= 300 ? "opacity-0 pointer-events-none" : "opacity-100",
            "transition-all duration-300 ease-in-out"
        )}>
            <motion.h2
            initial="initial"
            animate="animate"
            exit="exit"
            variants={textVariant}
            transition={{
                duration: 0.3,
                delay: 0.1,
                ease: easeInOut
            }}
            className='text-2xl font-medium tracking-tight capitalize'>
              Essential Design Assets.
            </motion.h2>
            <motion.h1
            initial="initial"
            animate="animate"
            exit="exit"
            variants={textVariant}
            transition={{
                duration: 0.3,
                delay: 0.2,
                ease: easeInOut
            }}
            className='md:text-[10rem] text-[3rem] font-normal mt-8 mb-3 tracking-tighter capitalize bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-700'>
              Design, better.
            </motion.h1>
            <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={textVariant}
            transition={{
                duration: 0.3,
                delay: 0.3,
                ease: easeInOut
            }}
            >
              <LinkElm href='/shop'>
                Shop Now
              </LinkElm>
            </motion.div>
        </div>
        <div className='md:w-[42vw] md:h-[42vw] w-[50vh] h-[50vh] bg-neutral-200 absolute right-0 top-5'>
            <motion.div
            initial={{
                width: 0,
                opacity: 0
            }}
            animate={{
                width: "100%",
                opacity: 1
            }}
            transition={{
                duration: 0.6,
                delay: 0.2,
                ease: easeInOut
            }}
            className='w-full h-full bg-neutral-200 relative overflow-hidden'>
                <Image
                src={'/hero.jpg'}
                alt='Hero'
                width={1000}
                height={1000}
                className='w-full h-full object-cover hover:scale-150 transition-all duration-3000'
                priority
                />
                <p className='absolute -right-20 bottom-20 rotate-90 text-neutral-500 whitespace-nowrap'>
                  Vector Characters & Logos
                </p>
            </motion.div>
        </div>
    </div>
  )
}

export default Hero