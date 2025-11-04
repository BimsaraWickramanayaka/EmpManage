import axios from "axios";
import { API_BASE_URL } from "./api";

const URL = `${API_BASE_URL}/Employees`;

export const getEmployees = () => axios.get(URL);
export const getEmployee = (id) => axios.get(`${URL}/${id}`);
export const addEmployee = (employee) => axios.post(URL, employee);
export const updateEmployee = (id, employee) => axios.put(`${URL}/${id}`, employee);
export const deleteEmployee = (id) => axios.delete(`${URL}/${id}`);
