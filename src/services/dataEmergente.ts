import api from "@/api/axios";
import type { MenuApiResponse, MenuData } from "@/types/menu";

// Devuelve la URL general usada por el acceso emergente.
export const fetchEmergenteData = async () => {
    return "https://cadtonerdistribuidores.com/";
};

// Desenvuelve status/data y entrega el arreglo de menús a la interfaz.
export const menuApps = async (): Promise<MenuData> => {
    try {
        const response = await api.get<MenuApiResponse>("/v1/menu");
        return response.data.data;
    } catch (error) {
        console.error("Error al obtener el menú", error);
        throw error;
    }
};
