import React, { useEffect, useState } from 'react'
import { ReservationStore } from '../store'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import appAxios from '../utils/appAxios';

const Reserverpopup = ({carid,setpopup}) => {
const{Reservation,addReservation}=ReservationStore()

const [disabledDates,setdisabledDates] = useState([]);
useEffect(()=>{
appAxios.get("/reservation/reservedDates/"+carid).then((res)=>setdisabledDates(res.data.data))
},[])
console.log(disabledDates)
const [startDate, setStartDate] = useState(new Date());
const [endDate, setEndDate] = useState(null);
const isRangeValid = (start, end, intervals) => {
  return !intervals.some(({ start: exStart, end: exEnd }) => {
    return (
      start <= exEnd && end >= exStart // basic interval overlap check
    );
  });
};
const onChange = (dates) => {
  const [start, end] = dates;

  if (start && end) {
    if (!isRangeValid(start, end, disabledDates)) {
      alert("Selected range overlaps with an unavailable period.");
      return;
    }
  }

  setStartDate(start);
  setEndDate(end);
};

function handleSubmit(e){

e.preventDefault()
const reservation={startDate:startDate,endDate:endDate,car:carid}
addReservation(reservation)

}
  return (
<div className="fixed top-1/2 h-lg left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white bg-sky-950 rounded-2xl border-2 border-amber-50 w-lg p-4">
 <button onClick={()=>setpopup(false)}>
  <span className='fixed h-lg top-0 right-0 rounded-full cursor-pointer transform -translate-x-1/2 bg-red-500 p-2' > close</span></button>
  Reserverpopup
  <form action="" onSubmit={handleSubmit}>
      <DatePicker
      selected={startDate}
      onChange={onChange}
      startDate={startDate}
      endDate={endDate}
      excludeDateIntervals={disabledDates}
      selectsRange
      selectsDisabledDaysInRange
      inline
    />
<button className='bg-cyan-500 px-4 rounded-xl cursor-pointer my-4'>Reserver</button>
</form>
</div>

  )
}

export default Reserverpopup