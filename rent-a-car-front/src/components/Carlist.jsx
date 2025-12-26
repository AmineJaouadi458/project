import React, { useEffect, useState } from "react";
import Carcard from "./Carcard";
import { useCarStore } from "../store";
import SearchCar from "./SearchCar";

const CarList = () => {
  const { cars, getcars } = useCarStore();
  const [Search, Setsearch] = useState("");
  const[brand,Setbrand]=useState('')


  useEffect(() => {
    getcars();
  }, []);

  let filtredcars =cars
  function filtercarmodel() {
 return cars.filter((car) => {
     return car.model.toUpperCase().includes(Search.toUpperCase()) && car.brand.toUpperCase().includes(brand.toUpperCase()) ;
    });
    
  }
   filtredcars= filtercarmodel();


  return (
    <div className="pb-24 w-[80%] mx-auto my-4">
      <SearchCar Search={Search} Setsearch={Setsearch} brand={brand} filtredcars={filtredcars} Setbrand={Setbrand}/>
      <div className="container">
        {/* Heading */}
        <h1
          data-aos="fade-up"
          className="text-3xl sm:text-4xl font-semibold font-serif mb-3"
        >
          Lorem ipsum dolor
        </h1>
        <p data-aos="fade-up" aos-delay="400" className="text-sm pb-10">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor iure
          nemo ab?
        </p>
        {/* Car listing */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-16">
            {filtredcars.map((data) => (
              <Carcard data={data} key={data._id} />
            ))}
          </div>
        </div>

        <div className="grid place-items-center mt-8">
          <button data-aos="fade-up" className="button-outline">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarList;
