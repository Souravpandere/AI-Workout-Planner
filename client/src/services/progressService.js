import api from "./api";

export const addProgress = (payload) => api.post("/progress", payload).then((r) => r.data);
export const getProgress = () => api.get("/progress").then((r) => r.data);
