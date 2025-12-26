import React, { useState } from "react";

const CarimgDetailes = ({ images }) => {
  const [image, Setimage] = useState(0);
  console.log(images instanceof Array);
  return (
    <div className="flex flex-col  ">
      {!(images instanceof Array) ? (
        <img src={images} alt="" />
      ) : (
        <div>
          <img src={images[image]} alt="" className="w-md object-cover items-center mx-auto h-[300px] "/>
          <div className="flex content-center justify-center w-fit gap-4 mx-auto py-2 flex-wrap">
            {images.map((img, i) => (
              <img src={img} alt="" onClick={() => Setimage(i)}   className={`w-28 mx-auto ${i === image ? "border-4 border-cyan-500" : "border-0"}`} />
            ))}
          </div>{" "}
        </div>
      )}
    </div>
  );
};

export default CarimgDetailes;
