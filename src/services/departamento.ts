import api from "@/api/axios";
import type {
    Departamento,
    DepartamentosApiResponse,
    MenuPorDepartamentoData,
    MenuPorDepartamentoResponse,
} from "@/types/menu";

// Obtiene los menús asociados con un departamento específico.
export const menuPorDepartamento = async (idDepartamento: number): Promise<MenuPorDepartamentoData> => {
    try {
        const response = await api.get<MenuPorDepartamentoResponse>(`/v1/menu/departamento/${idDepartamento}`);
        return response.data.data;
    } catch (error) {
        console.error("Error al obtener los menús del departamento", error);
        throw error;
    }
};

// Devuelve la lista de departamentos después de desenvolver la respuesta del API.
export const departamentos = async (): Promise<Departamento[]> => {
    try {
        const response = await api.get<DepartamentosApiResponse>("/v1/menu/departamentos");
        return response.data.data.departamentos;
    } catch (error) {
        console.error("Error al obtener los departamentos", error);
        throw error;
    }
};
