import axios from "axios";
import { serverURL } from "./serverURL";

// Common API functions for GET, POST, PUT, DELETE
export const GET = async (endpoint) => {
  return await axios.get(`${serverURL}/${endpoint}`);
};

export const POST = async (endpoint, data) => {
  return await axios.post(`${serverURL}/${endpoint}`, data);
};

export const PUT = async (endpoint, id, data) => {
  return await axios.put(`${serverURL}/${endpoint}/${id}`, data);
};

export const DELETE = async (endpoint, id) => {
  return await axios.delete(`${serverURL}/${endpoint}/${id}`);
};


//  Delete all items from a collection(history)
export const DELETE_ALL = async (endpoint) => {
  const res = await GET(endpoint);
  const items = res.data; //res.data → contains the actual list of items (eg: all deleted medicines).
                          //items → now stores that list as an array.
  for (let item of items) {
    await DELETE(endpoint, item.id);
  }
};
