// Registro individual enviado por el endpoint de menú.
export interface Menu {
    MenuId: number;
    MenuDescripcion: string;
    MenuUrl: string;
}

// Lista de menús que consume el catálogo.
export interface MenuData {
    menus: Menu[];
}

// Sobre externo que envuelve la respuesta del endpoint de menú.
export interface MenuApiResponse {
    status: string;
    data: MenuData;
}

// Departamento disponible para filtrar las aplicaciones.
export interface Departamento {
    DepartamentoId: number;
    DepartamentoNombre: string;
}

// Datos que devuelve el endpoint de departamentos.
export interface DepartamentosData {
    departamentos: Departamento[];
}

// Sobre externo que envuelve la respuesta de departamentos.
export interface DepartamentosApiResponse {
    status: string;
    data: DepartamentosData;
}

// Respuesta de menús limitada a un departamento.
export interface MenuPorDepartamentoData {
    departamento: Departamento;
    menus: Menu[];
}

// Sobre externo del endpoint de menús por departamento.
export interface MenuPorDepartamentoResponse {
    status: string;
    data: MenuPorDepartamentoData;
}
