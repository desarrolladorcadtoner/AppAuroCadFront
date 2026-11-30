// Registro individual enviado por el endpoint de menú.
export interface Menu {
    MenuId: number;
    MenuDescripcion: string;
    MenuUrl: string;
}

// Contenido interno de data en la respuesta del API.
export interface MenuData {
    menus: Menu[];
}

// Sobre externo que envuelve la respuesta del endpoint.
export interface MenuApiResponse {
    status: string;
    data: MenuData;
}
