import axios from "axios";

const API = axios.create({
  baseURL: "https://0p7grjuglk.execute-api.ap-southeast-1.amazonaws.com/Prod"
});


export const getSkills = () => API.get("/skills");
export const getProjects = () => API.get("/getProjects");
export const getProfiles = () => API.get("/getProfiles");
export const sendContact = (data) => API.post("/contact", data);
export const getRating = () => API.get("/rating");
export const postRating = (data) => API.post("/rating", data);
export const getVisitors = () => API.post("/visitor");