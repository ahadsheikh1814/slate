import { cn } from '@/lib/utils'
import React from 'react'

const Container = ({children,className}:{children:React.ReactNode,className?:string}) => {
  return (
    <main
    className={cn(
        className,
        "w-full md:px-40 px-10 relativen overflow-hidden min-h-screen"
    )}
    >{children}</main>
  )
}

export default Container