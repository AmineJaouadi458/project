import { create } from "zustand";
import appAxios  from "./utils/appAxios";
import { toast } from "react-toastify";

const useAuthstore = create((set) => ({
  user: null,
  isAuthenticated: false,
  refresh:()=>  appAxios.get("/user/verify").then((res) =>{
    if( res.data.status=="SUCCESS"){
      set({ user: res.data.data, isAuthenticated: true })
    }
  }),

  login: (userData) => set({ user: userData, isAuthenticated: true }),
  logout: () => {
    toast.promise(
      appAxios.get("/user/logout").then((res) => console.log(res.data)),
      { success: "loged out successfuly", error: "error" }
    );

    set({ user: null, isAuthenticated: false });
  },
}));
const useCarStore = create((set) => ({
  cars: [],
  getcars: () => {
    toast.promise(
      appAxios.get("/car").then((res) => set({ cars: res.data.data })),
      { loading: "pending", error: "error" }
    );
  },
}));
const ReservationStore = create((set) => ({
  Reservation: [],
  addReservation: (reservation) => {
    toast.promise(
      appAxios
        .post("/reservation",reservation)
        .then((res) => set({ Reservation: res.data.data }))
     ,
      { loading: "pending", error: "car not availble", success: "success" }
    );
  },
}));

export { useCarStore, useAuthstore, ReservationStore };
