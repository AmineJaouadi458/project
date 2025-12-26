import React from 'react'
import { Link } from 'react-router'

const Carcard = ({data}) => {
  return (
    <div
    data-aos="fade-up"
    data-aos-delay={data.mileage}
    className=" bg-cyan-950 space-y-3 border-2 border-gray-300 hover:border-primary p-3 rounded-xl relative group"
  >
    <div className="w-full h-[180px]">
      <img
        src={data.image[0]}
        alt=""
        className=" -mask-linear-50 mask-linear-from-60%  my-5 w-full h-[160px] object-contain sm:translate-x-8 group-hover:sm:translate-x-16 duration-700"
      />
    </div>
    <div className="space-y-2 flex  justify-between w-full">
      <h1 className="text-primary font- text-2xl">{data.brand}</h1>
      <h1 className="text-primary font- text-2xl">{data.model}</h1>
      </div>
      <div className="space-y-2 flex ">

      <div className="flex justify-between items-center text-xl font-semibold">
        <p>${data.price}/Day</p>
    
      </div>
  
    </div>
    <p className="text-xl font-semibold absolute top-0 left-3">
      {data.mileage}km
    </p>
  <Link to={`/SingleCar/${data._id}`}> <button className='right'> Details</button></Link>
  </div>
  )
}

export default Carcard