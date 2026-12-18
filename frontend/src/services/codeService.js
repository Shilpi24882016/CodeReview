import apiRequest from "./api";

export const codeService = {
  getAllCodes: () => apiRequest("/api/codes"),

  getCodeById: (id) => apiRequest(`/api/codes/${id}`),

  getMyCodes: () => apiRequest("/api/codes/my"),

  submitCode: (codeData) =>
    apiRequest("/api/codes", {
      method: "POST",
      body: JSON.stringify(codeData),
    }),

  updateCode: (id, codeData) =>
    apiRequest(`/api/codes/${id}`, {
      method: "PUT",
      body: JSON.stringify(codeData),
    }),

  deleteCode: (id) =>
    apiRequest(`/api/codes/${id}`, {
      method: "DELETE",
    }),
};