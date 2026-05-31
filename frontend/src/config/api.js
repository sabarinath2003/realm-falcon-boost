export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_STUDENTS: () => API_BASE_URL + "/api/students",
  POST_STUDENTS: () => API_BASE_URL + "/api/students",
  DELETE_STUDENTS_ID: (id) => API_BASE_URL + "/api/students/" + id + "",
  POST_ATTENDANCE: () => API_BASE_URL + "/api/attendance",
  GET_ATTENDANCE_TODAY: () => API_BASE_URL + "/api/attendance/today",
  POST_ATTENDANCE_BACKUP: () => API_BASE_URL + "/api/attendance/backup",
  POST_STUDENTS_IMPORT: () => API_BASE_URL + "/api/students/import"
};
