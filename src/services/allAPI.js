import * as commonAPI from "./commonAPI";

// Specific API functions for medicines
export const getAllMedicines = () => commonAPI.GET("medicines");
export const addMedicine = (data) => commonAPI.POST("medicines", data);
export const updateMedicine = (id, data) => commonAPI.PUT("medicines", id, data);

// deleteMedicine: save to history before deleting
export const deleteMedicine = async (id) => {
  const med = await commonAPI.GET(`medicines/${id}`); // GET : fetches the medicine data that you want to delete.
  await commonAPI.POST("history", { ...med.data, deletedAt: new Date().toISOString() });
                //{ ...med.data, deletedAt: new Date().toISOString() } does two things:
                //...med.data → copies all properties of the deleted medicine (name, purpose, expiry, stock).
                //deletedAt: new Date().toISOString() → adds a timestamp showing when the medicine was deleted.
  return await commonAPI.DELETE("medicines", id);
};

// History APIs
export const getHistory = () => commonAPI.GET("history");
export const deleteHistory = () => commonAPI.DELETE_ALL("history");



