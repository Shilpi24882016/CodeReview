import apiRequest from "./api";

export const codeService = {
  getAllCodes: () => apiRequest("/api/submissions"),

  getCodeById: (id) => apiRequest(`/api/submissions/${id}`),

  getMyCodes: () => apiRequest("/api/submissions/my"),

  submitCode: (codeData) =>
    apiRequest("/api/submissions", {
      method: "POST",
      body: JSON.stringify(codeData),
    }),

  updateCode: (id, codeData) =>
    apiRequest(`/api/submissions/${id}`, {
      method: "PUT",
      body: JSON.stringify(codeData),
    }),

  deleteCode: (id) =>
    apiRequest(`/api/submissions/${id}`, {
      method: "DELETE",
    }),
};