import Articals from '@/components/landing/Articals'
import Hero from '@/components/landing/Hero'
import Products from '@/components/landing/Products'
import Text from '@/components/landing/text'
import React from 'react'

const Home = () => {
  return (
    <div className='min-h-[300vh]'>
      <Hero/>
      <Products/>
      <Text/>
      <Articals/>
    </div>
  )
}

export default Home