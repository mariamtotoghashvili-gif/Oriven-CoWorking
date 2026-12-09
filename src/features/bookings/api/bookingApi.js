import { apiClient } from "../../../services/apiClient";

export const bookingsApi = {
  getAll: () => apiClient.get("/bookings"),
  create: (bookingData) => apiClient.post("/bookings", bookingData),
  remove: (id) => apiClient.delete(`/bookings/${id}`),
};