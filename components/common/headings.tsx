import React from 'react'

const Headings = ({
    batch,
    heading,
    description
}: {
    batch : string,
    heading : string,
    description : string,
}) => {
  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="bg-white text-neutral-600  font-primary text-lg 
             font-medium  px-4.5 py-1.5 rounded-full shadow-sm ">
              {batch}
            </span>
            <h2 className="font-primary text-black font-medium lg:text-6xl   text-4xl  leading tracking-tight mt-4">
                {heading}
              
            </h2>
            <p className="font-primary lg:text-xl  text-lg  text-neutral-700  mt-5 max-w-[440px]">
                {description}
            </p>
          </div>
  )
}

export default Headings