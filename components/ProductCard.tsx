import Image from 'next/image';
import React from 'react'

type ProductCardProps = {
    src: string;
    src2: string;
    title: string;
    price: string;
}

const ProductCard = (props: ProductCardProps) => {
  return (
    <div className='w-80 h-96 cursor-pointer group/parent relative'>
        <div className='w-full h-80 overflow-hidden relative'>
            <Image
            src={props.src}
            alt={props.title}
            width={500}
            height={500}
            className='h-full w-full object-cover absolute inset-0 opacity-100 group-hover/parent:opacity-0 transition-opacity duration-300 ease-in-out'
            />
            <Image
            src={props.src2}
            alt={props.title}
            width={500}
            height={500}
            className='h-full w-full object-cover absolute inset-0 opacity-0 group-hover/parent:opacity-100 transition-all duration-300 ease-in-out hover:scale-110'
            />
            <div className='absolute bottom-0 left-0 bg-black w-full h-0 group-hover/parent:h-12 transition-all duration-300 ease-out flex justify-center items-center overflow-hidden'>
                <h1 className='text-white text-sm font-medium opacity-0 group-hover/parent:opacity-100 transition-opacity duration-300 delay-100'>
                    Choose Options
                </h1>
            </div>
        </div>
        <div className='mt-3 px-2'>
            <h3 className='text-base font-medium text-gray-800'>{props.title}</h3>
            <p className='text-lg font-semibold text-gray-900 mt-1'>{props.price}</p>
        </div>
    </div>
  )
}

export default ProductCard