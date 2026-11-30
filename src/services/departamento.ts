import api from "@/api/axios";
import type {
    Departamento,
    DepartamentosApiResponse,
    MenuPorDepartamentoResponse,
} from "@/types/menu";

// Obtiene la respuesta completa para conservar el mensaje del API.
export const menuPorDepartamento = async (idDepartamento: number): Promise<MenuPorDepartamentoResponse> => {
    try {
        // Se conserva la respuesta completa para no perder el mensaje del API.
        const response = await api.get<MenuPorDepartamentoResponse>(`/v1/menu/departamento/${idDepartamento}`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener los menús del departamento", error);
        throw error;
    }
};

// Devuelve la lista de departamentos después de desenvolver la respuesta del API.
export const departamentos = async (): Promise<Departamento[]> => {
    try {
        // Extrae el arreglo interno de departamentos de la respuesta envuelta.
        const response = await api.get<DepartamentosApiResponse>("/v1/menu/departamentos");
        return response.data.data.departamentos;
    } catch (error) {
        console.error("Error al obtener los departamentos", error);
        throw error;
    }
};
