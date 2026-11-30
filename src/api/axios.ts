
import axios from "axios";

// Usa /api en el mismo origen; Vite lo reenvía al servidor del API.
const api = axios.create({
    baseURL: "/api",
    headers: {
        "Content-Type": "application/json",
    },
});



export default api;
