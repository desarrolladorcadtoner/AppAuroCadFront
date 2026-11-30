import type { IconName } from "../components/Icon";

export type Category =
  | "Todas las aplicaciones"
  | "Administración y finanzas"
  | "Operaciones"
  | "Personal y gestión";

export interface Application {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  color: "blue" | "pink" | "light";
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

export const applications: Application[] = [
  {
    id: "rh",
    name: "AuroRH",
    description:
      "Sistema de control de empleados, reclutamiento, procesamiento de nómina y expedientes.",
    icon: "users",
    color: "blue",
    branded: true,
    category: "Personal y gestión",
  },
  {
    id: "activos",
    name: "AuroActivos",
    description: "Sistema de control de activos, control de gastos a los mismos y sus expedientes.",
    icon: "folder",
    color: "blue",
    category: "Operaciones",
  },
  {
    id: "cxc",
    name: "AuroCxC",
    description:
      "CRM de cobranza vencida, historial de contactos de cobranza, indicadores de recuperación y vencimiento.",
    icon: "coins",
    color: "blue",
    branded: true,
    category: "Administración y finanzas",
  },
  {
    id: "costo",
    name: "Costo Por Página",
    description:
      "Control de contratos de equipo en comodato, facturación de los excedentes, consumos y servicios cargados.",
    icon: "invoice",
    color: "pink",
    category: "Administración y finanzas",
  },
  {
    id: "trafico",
    name: "AuroTráfico",
    description: "Rastreo de unidades, entregas y mesa de control de las mismas.",
    icon: "truck",
    color: "blue",
    category: "Operaciones",
  },
  {
    id: "indicadores",
    name: "AuroIndicadores",
    description: "Indicadores de ventas diaria y mensual.",
    icon: "trend",
    color: "pink",
    category: "Administración y finanzas",
  },
  {
    id: "ventas",
    name: "AuroVentas",
    description: "Control de ventas, pedidos, seguimiento y estadísticas de venta.",
    icon: "chart",
    color: "blue",
    category: "Operaciones",
  },
  {
    id: "documentos",
    name: "Control de Documentos",
    description:
      "Conciliación y seguimiento de entrada de documentos, ingresos, egresos, notas de crédito y comprobantes de pago.",
    icon: "monitor",
    color: "blue",
    category: "Administración y finanzas",
  },
  {
    id: "gerencial",
    name: "Gestión gerencial",
    description: "Gestión gerencial.",
    icon: "settings",
    color: "pink",
    category: "Personal y gestión",
  },
  {
    id: "security",
    name: "AuroSecurity",
    description:
      "Consulta de aperturas y cierres de sucursales y CEDIS, integradas a plataforma Virtual Key Pad.",
    icon: "shield",
    color: "pink",
    category: "Operaciones",
  },
  {
    id: "fin",
    name: "AuroFin",
    description: "Captura de estados diarios de bancos.",
    icon: "bank",
    color: "blue",
    branded: true,
    category: "Administración y finanzas",
  },
  {
    id: "egresos",
    name: "AuroEgresos",
    description: "Captura de cuentas por pagar y vencimientos.",
    icon: "invoice",
    color: "pink",
    branded: true,
    category: "Administración y finanzas",
  },
  {
    id: "tramites",
    name: "TRÁMITES",
    description: "Solicitudes y seguimiento de trámites internos.",
    icon: "clipboard",
    color: "light",
    category: "Personal y gestión",
  },
  {
    id: "estados",
    name: "Estados Financieros",
    description: "Consulta de estados financieros.",
    icon: "report",
    color: "blue",
    category: "Administración y finanzas",
  },
];
