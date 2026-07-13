import api from "./api";

export const updateProfile = (payload) => api.put("/profile", payload).then((r) => r.data);
export const changePassword = (payload) => api.put("/profile/password", payload).then((r) => r.data);
export const updateSettings = (payload) => api.put("/profile/settings", payload).then((r) => r.data);
export const deleteAccount = () => api.delete("/profile").then((r) => r.data);
