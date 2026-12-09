import { apiClient } from "../../../services/apiClient";

export const spacesApi = {
  getAll: () => apiClient.get("/spaces"),
  getById: (id) => apiClient.get(`/spaces/${id}`),
};