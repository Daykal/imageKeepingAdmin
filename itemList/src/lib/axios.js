import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";


  
console.log("BaseeeeeeeeeeeeUrl: ", baseURL)
  
const axiosInstance = axios.create({
  // baseURL: import.meta.mode === "development" ? "http://localhost:3000" : "/api",
  //baseURL: "http://140.82.58.69:3000/api",
 // baseURL: "https://images.motif.knittedforyou.com/api",
  baseURL,
  withCredentials: true,
});

export default axiosInstance;