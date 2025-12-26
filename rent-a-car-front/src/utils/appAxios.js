import axios from "axios"
export const appAxiosWithCredentials=axios.create({baseURL:"http://localhost:5000/api"})
const appAxios=axios.create({baseURL:"http://localhost:5000/api", withCredentials: true,})

export default appAxios;
export const baseUrl="http://localhost:5000/"