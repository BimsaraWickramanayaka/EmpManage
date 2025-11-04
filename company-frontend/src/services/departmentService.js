import axios from "axios";
import { API_BASE_URL } from "./api";

const URL = `${API_BASE_URL}/Departments`;

export const getDepartments = () => axios.get(URL);
export const getDepartment = (id) => axios.get(`${URL}/${id}`);
export const addDepartment = (department) => axios.post(URL, department);
export const updateDepartment = (id, department) => axios.put(`${URL}/${id}`, department);
export const deleteDepartment = (id) => axios.delete(`${URL}/${id}`);
