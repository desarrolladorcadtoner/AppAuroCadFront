import { useEffect, useState } from "react";
import type { Category } from "../data/applications";
import { Icon } from "./Icon";
import { departamentos } from "@/services/departamento"
import type { Departamento } from "@/types/menu";
interface NavegationProps {
    reset: () => void;
    menuRef: React.RefObject<HTMLDivElement | null>;
    view: "all" | "favorites";
    setView: (view: "all" | "favorites") => void;
    category: Category;
    setCategory: (category: Category) => void;
    categories: Category[];
    favorites: number[];
    menu: "apps" | "notifications" | "profile" | null;
    setMenu: (menu: "apps" | "notifications" | "profile" | null) => void;
    setModal: (modal: { type: "help" | "logout" }) => void;
    // Se usan para marcar el departamento activo y avisar a App cuando cambia la selección.
    selectedDepartmentId: number | null;
    onSelectDepartment: (idDepartamento: number) => void;
    helpOpen: boolean;
    onShowCharacter: (text: string) => void;
}

// Navegación principal, filtros de área, favoritos y ayuda.
function Navegation({ reset, menuRef, view, setView, category, setCategory, categories, favorites, menu, setMenu, setModal, selectedDepartmentId, onSelectDepartment, helpOpen, onShowCharacter }: NavegationProps) {
    // Guarda los departamentos para construir el menú desplegable.
    const [departamentosData, setDepartamentosData] = useState<Departamento[]>([])

    useEffect(() => {
        // Solicita al API los departamentos disponibles al montar la navegación.
        const cargarDepartamentos = async () => {
            try {
                const response = await departamentos();
                setDepartamentosData(response);
            } catch (error) {
                console.error(error);
            }
        }
        cargarDepartamentos();
    }, []);



    // Notificaciones temporales que se muestran en el menú lateral.
    const [notifications, setNotifications] = useState([
        {
            title: "Bienvenido a APP AURO",
            text: "Todas tus herramientas de trabajo, en un solo lugar.",
            time: "Ahora",
        },
        {
            title: "Tus aplicaciones, más cerca",
            text: "Usa la estrella de cada aplicación para guardarla en Favoritos.",
            time: "Hoy",
        },
        {
            title: "Encuentra lo que necesitas",
            text: "Busca por nombre o filtra las aplicaciones por área.",
            time: "Hoy",
        },
    ]);

    return (
        <div className="navigation" ref={menuRef}>
            <nav className="nav-content" aria-label="Navegación principal">
                <button
                    className={`nav-item ${selectedDepartmentId === null && view === "all" && category === categories[0] ? "active" : ""}`}
                    onClick={reset}
                >
                    <Icon name="home" size={21} />
                    <span>Inicio</span>
                </button>
                <div className="nav-dropdown">
                    <button
                        className={`nav-item ${selectedDepartmentId !== null ? "active" : menu === "apps" || category !== categories[0] ? "selected" : ""}`}
                        aria-expanded={menu === "apps"}
                        onClick={() => setMenu(menu === "apps" ? null : "apps")}
                    >
                        <Icon name="grid" size={20} />
                        <span>Aplicaciones</span>
                        <Icon name="chevron" size={12} className="rotate-90" />
                    </button>
                    {menu === "apps" && (
                        <div className="dropdown category-menu">
                            <p>EXPLORAR POR DEPARTAMENTO</p>

                            <div className="departamentos-list">
                                {departamentosData
                                //.filter((item)=>![23].includes(item.DepartamentoId))  //este filtro esta en caso de que se requiera no mostrar uno o varios departamentos
                                .map((item) => (
                                    <button
                                        key={item.DepartamentoId}
                                        aria-pressed={selectedDepartmentId === item.DepartamentoId}
                                        onClick={() => {
                                            // Envía el ID elegido a App para cargar sus menús.
                                            onSelectDepartment(item.DepartamentoId);
                                            setMenu(null);
                                        }}
                                    >
                                        <span>{item.DepartamentoNombre}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                {/*<button
                    className={`nav-item ${view === "favorites" ? "active" : ""}`}
                    onClick={() => {
                        setView("favorites");
                        setCategory(categories[0]);
                        setMenu(null);
                    }}
                >
                    <Icon name="star" size={21} />
                    <span>Favoritos</span>
                    {favorites.length > 0 && <span className="favorite-count">{favorites.length}</span>}
                </button>*/}
                <div className="nav-dropdown">
                    <button
                        className={`nav-item ${menu === "notifications" ? "active" : ""}`}
                        aria-expanded={menu === "notifications"}
                        aria-label={`Notificaciones, ${notifications.length} sin leer`}
                        onClick={() => {
                            onShowCharacter("Ahora no joven, estamos trabajando en eso");
                            setMenu(null);
                        }}
                    >
                        <Icon name="bell" size={20} />
                        <span>Notificaciones</span>
                        {notifications.length > 0 && (
                            <span className="notification-count">{notifications.length}</span>
                        )}
                    </button>
                    {menu === "notifications" && (
                        <div className="dropdown notifications-menu">
                            <div className="dropdown-heading">
                                <strong>Notificaciones</strong>
                                <span>{notifications.length} nuevas</span>
                            </div>
                            {notifications.length ? (
                                <>
                                    {notifications.map((item) => (
                                        <div className="notification" key={item.title}>
                                            <span className="notification-dot" />
                                            <div>
                                                <strong>{item.title}</strong>
                                                <p>{item.text}</p>
                                                <small>{item.time}</small>
                                            </div>
                                        </div>
                                    ))}
                                    <button className="read-all" onClick={() => setNotifications([])}>
                                        <Icon name="check" size={16} />
                                        Marcar todas como leídas
                                    </button>
                                </>
                            ) : (
                                <div className="notifications-empty">
                                    <Icon name="check" />
                                    <p>Estás al día. No hay nuevas notificaciones.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <button
                    className={`nav-item ${helpOpen ? "active" : ""}`}
                    onClick={() => {
                        onShowCharacter("");
                        setMenu(null);
                    }}
                >
                    <Icon name="help" size={20} />
                    <span>Ayuda</span>
                </button>
                {/* <span className="nav-separator" />
                <button
                    className="nav-item logout"
                    onClick={() => {
                        setModal({ type: "logout" });
                        setMenu(null);
                    }}
                >
                    <Icon name="logout" size={20} />
                    <span>Cerrar sesión</span>
                </button>
                */}
            </nav>
        </div>
    );
}

export default Navegation;
