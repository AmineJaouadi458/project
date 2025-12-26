import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import appAxios from "../utils/appAxios";
import CarimgDetailes from "../components/CarimgDetailes";
import Reserverpopup from "../components/Reserverpopup";

const SingleCar = () => {
  const { id } = useParams();
  const [car, Setcar] = useState({});
  const[Popup,Setpopup]=useState(false)

  useEffect(() => {
    appAxios.get(`/car/${id}`).then((res) => Setcar(res.data.data));
  }, []);
  console.log(car);
  return (
    <div className="flex  sm:flex-row  flex-col gap-6 justify-around bg-gray-900 text-white p-8 rounded-lg">
      <CarimgDetailes images={car.image} />
      <div className="flex flex-col gap-4  items-center w-1/2 justify-center capitalize border-1 p-5 border-gray-300">
          <h1>{car.brand}  {car.model}</h1>
          <p>number of places : {car.nbOfPlaces}</p>
          <p>energy type : {car.energy}</p>
          <p>horse power : {car.horsePower} hp</p>
          <p>milage : {car.mileage}</p>
          <p>color : {car.color}</p>
          <p>gear : {car.gear}</p>
          <p>price : $ {car.price}</p>
          {car.status === "available" ? (
  <div className="bg-green p-4">
 <span class="inline-flex items-center bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300">
                <span class="w-2 h-2 me-1 bg-green-500 rounded-full"></span>
                {car.status}
            </span>
  </div>
) : car.status === "rented" ? (
  <div>
    <span class="inline-flex items-center bg-red-200 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-red-900 dark:text-red-300">
                <span class="w-2 h-2 me-1 bg-red-500 rounded-full"></span>
                {car.status}
            </span>
    
  </div>
) :  <span class="inline-flex items-center bg-yellow-100 text-yellow-500 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-yellow-900 dark:text-yellow-300">
<span class="w-2 h-2 me-1 bg-yellow-500 rounded-full"></span>
{car.status}
</span>}

             
<button className=" w-fit rounded-3xl  p-2 center bg-sky-500 px-4" onClick={()=>Setpopup(!Popup)}>reserve car</button>
    
  {Popup ? <Reserverpopup carid={car._id} setpopup={Setpopup}/>:null }
      </div>
    </div>
  );
};

 
export default SingleCar;
