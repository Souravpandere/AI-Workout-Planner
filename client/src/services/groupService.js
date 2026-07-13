import api from "./api";

export const createGroup = (payload) => api.post("/groups", payload).then((r) => r.data);
export const joinGroup = (inviteCode) => api.post("/groups/join", { inviteCode }).then((r) => r.data);
export const getMyGroups = () => api.get("/groups").then((r) => r.data);
export const getGroupLeaderboard = (id) => api.get(`/groups/${id}/leaderboard`).then((r) => r.data);
export const leaveGroup = (id) => api.delete(`/groups/${id}/leave`).then((r) => r.data);
