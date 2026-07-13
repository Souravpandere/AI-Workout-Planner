import api from "./api";

export const generateWorkoutPlan = (payload) => api.post("/planner/generate", payload).then((r) => r.data);
export const regenerateWorkoutPlan = (id) => api.post(`/planner/regenerate/${id}`).then((r) => r.data);
export const chatWithCoach = (message) => api.post("/planner/chat", { message }).then((r) => r.data);

export const getWorkouts = (search = "") =>
  api.get("/workouts", { params: search ? { search } : {} }).then((r) => r.data);
export const getWorkoutById = (id) => api.get(`/workouts/${id}`).then((r) => r.data);
export const deleteWorkout = (id) => api.delete(`/workouts/${id}`).then((r) => r.data);
export const duplicateWorkout = (id) => api.post(`/workouts/${id}/duplicate`).then((r) => r.data);
export const completeWorkout = (id) => api.patch(`/workouts/${id}/complete`).then((r) => r.data);
