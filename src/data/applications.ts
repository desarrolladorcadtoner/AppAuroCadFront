import type { IconName } from "../components/Icon";

// Categorías disponibles para organizar el catálogo.
export type Category =
  | "Todas las aplicaciones"
  | "Administración y finanzas"
  | "Operaciones"
  | "Personal y gestión";

// Metadatos visuales locales; la descripción y URL llegan del API.
export interface Application {
  id: number;
  name: string;
  description?: string;
  icon: IconName;
  color: "blue" | "pink" | "light"| "gray";
  category: Exclude<Category, "Todas las aplicaciones">;
  branded?: boolean;
  /** Añadir aquí la URL real cuando el módulo esté disponible. */
  href?: string;
}

export const categories: Category[] = [
  "Todas las aplicaciones",
  "Administración y finanzas",
  "Operaciones",
  "Personal y gestión",
];

// Catálogo base que conserva nombres, iconos, colores y categorías.
export const applications: Application[] = [
  {
    id: 1,
    name: "AuroRH",
    icon: "users",
    color: "blue",
    branded: true,
    category: "Personal y gestión",
  },
  {
    id: 2,
    name: "AuroActivos",
    icon: "folder",
    color: "blue",
    category: "Operaciones",
  },
  {
    id: 3,
    name: "AuroCxC",
    icon: "coins",
    color: "blue",
    branded: true,
    category: "Administración y finanzas",
  },
  {
    id: 4,
    name: "Costo Por Página",
    icon: "invoice",
    color: "pink",
    category: "Administración y finanzas",
  },
  {
    id: 5,
    name: "AuroTráfico",
    icon: "truck",
    color: "blue",
    category: "Operaciones",
  },
  {
    id: 6,
    name: "AuroIndicadores",
    icon: "trend",
    color: "pink",
    category: "Administración y finanzas",
  },
  {
    id: 7,
    name: "AuroVentas",
  
    icon: "chart",
    color: "blue",
    category: "Operaciones",
  },
  {
    id: 8,
    name: "Control de Documentos",
    icon: "monitor",
    color: "blue",
    category: "Administración y finanzas",
  },
  {
    id: 9,
    name: "MantenimientoCad",
    icon: "wrench",
    color: "gray",
    category: "Personal y gestión",
  },
  {
    id: 10,
    name: "Gestión gerencial",
    icon: "settings",
    color: "pink",
    category: "Personal y gestión",
  },
  {
    id: 11,
    name: "AuroSecurity",
    icon: "shield",
    color: "pink",
    category: "Operaciones",
  },
  {
    id: 12,
    name: "AuroFin",
    icon: "bank",
    color: "blue",
    branded: true,
    category: "Administración y finanzas",
  },
  {
    id: 13,
    name: "AuroEgresos",
    icon: "invoice",
    color: "pink",
    branded: true,
    category: "Administración y finanzas",
  },
  {
    id: 16,
    name: "TRÁMITES",
    icon: "clipboard",
    color: "light",
    category: "Personal y gestión",
  },
  {
    id: 15,
    name: "AuroNom035",
    icon: "report",
    color: "blue",
    category: "Administración y finanzas",
  },
];
