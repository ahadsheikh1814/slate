"use client"
import React from 'react'
import { easeInOut, motion } from 'motion/react'
import LinkElm from '../Link'
import ProductCard from '../ProductCard'


const Products = () => {
  return (
    <div className='min-h-screen w-full'>
        <motion.h1
            transition={{
                duration: 0.3,
                delay: 0.1,
                ease: easeInOut
            }}
            whileInView={{
                y:0,
                opacity:1
            }}
            initial={{
                y:20,
                opacity:0
            }}
            className='text-7xl font-normal tracking-tight capitalize'>
        Latest Products</motion.h1>

        <LinkElm href={'/shop'} className='mt-10 font-normal'>
        Explore All
        </LinkElm>
        
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <ProductCard
             src='https://i.pinimg.com/1200x/2e/dc/19/2edc19414aad467e8128af5af9390553.jpg'
             src2='https://i.pinimg.com/1200x/db/0a/10/db0a10d8fb054631129b4d907a494141.jpg'
             title='Landing page'
             price="$30"
            />
            <ProductCard
             src='https://i.pinimg.com/736x/7c/4f/81/7c4f81eae8bb4b3993cfb5d5e1b3ec9b.jpg'
             src2='https://i.pinimg.com/736x/80/e7/64/80e76424574d63bf31cbbc71d0ca6527.jpg'
             title='Landing page'
             price="$30"
            />
            <ProductCard
             src='https://i.pinimg.com/736x/8f/39/c4/8f39c40449d2f512763fff45719b20e3.jpg'
             src2='https://i.pinimg.com/1200x/ec/c2/91/ecc291921e038f7d08a420345b197442.jpg'
             title='Landing page'
             price="$30"
            />
            <ProductCard
             src='https://i.pinimg.com/1200x/29/c6/6a/29c66ad7060ac603179be9bb5f733ffc.jpg'
             src2='https://i.pinimg.com/1200x/2c/9e/8a/2c9e8ae9919a56bd2df20eefac3eb119.jpg'
             title='Landing page'
             price="$30"
            />
            <ProductCard
             src='https://i.pinimg.com/736x/59/96/5f/59965f6aff41b6d9969b616875566930.jpg'
             src2='https://i.pinimg.com/1200x/46/73/1b/46731bc440bcd17834b52537022d8cc4.jpg'
             title='Landing page'
             price="$30"
            />
            <ProductCard
             src='https://i.pinimg.com/1200x/2b/05/89/2b05892c6d2a30892717bbb2b80c3ba9.jpg'
             src2='https://i.pinimg.com/1200x/3c/2a/d9/3c2ad9e84e2808b8acf8c5b036ccc9cf.jpg'
             title='Landing page'
             price="$30"
            />
        </div>
    </div>
  )
}

export default Products