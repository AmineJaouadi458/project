import React from 'react'

const SearchCar = ({Search,Setsearch,filtredcars,Setbrand}) => {
    var existBrands=filtredcars.map(car=>car.brand)
    existBrands=[... new Set(existBrands)]
  return (
    <div className='bg-red flex gap-4 justify-center items-center'>
        <div>
        <h1>search with car model</h1>
        <input type="text" name="model"  value={Search} onChange={(e)=>Setsearch(e.target.value)} className='text-white border-4 px-4 border-amber-400'/>
    </div>
    <div className='text-white'>
        <h1>Select  car brand</h1>
<select name="" id="" onChange={(e)=>Setbrand(e.target.value)} className='bg-black p-1' >
<option value="">select car brand</option>
  
    {existBrands.map((br)=>
            <option value={br}>{br}</option>


    )}
</select>
    </div>
    <div>
    <input type="range" min="5" max="10" step="0.5" />
  <label for="cowbell">price</label>
</div>
    </div>
  )
}

export default SearchCar