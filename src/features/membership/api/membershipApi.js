import { apiClient } from "../../../services/apiClient";

export const membershipApi = {
  getAll: () => apiClient.get("/memberships"),
  requestTour: (tourData) => apiClient.post("/tourRequests", tourData),
};