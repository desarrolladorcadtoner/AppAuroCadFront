import { useEffect, useRef, useState } from "react";
import { applications, categories, type Application, type Category } from "./data/applications";
import { Icon } from "./components/Icon";

function Brand({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand ${small ? "brand-small" : ""}`} aria-label="Cadtoner">
      <span>
        cad
        <span className="brand-paper">
          <span />
        </span>
      </span>
      <span>toner</span>
    </span>
  );
}

type Modal = { type: "app"; app: Application } | { type: "help" } | { type: "logout" } | null;

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("Todas las aplicaciones");
  const [view, setView] = useState<"all" | "favorites">("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [menu, setMenu] = useState<"apps" | "notifications" | "profile" | null>(null);
  const [modal, setModal] = useState<Modal>(null);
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
  const modalRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dismiss = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenu(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(null);
    };
    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    if (modal) {
      lastFocused.current = document.activeElement as HTMLElement;
      modalRef.current?.showModal();
    } else {
      modalRef.current?.close();
      lastFocused.current?.focus();
    }
  }, [modal]);

  const toggleFavorite = (id: string) =>
    setFavorites((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  const reset = () => {
    setQuery("");
    setCategory("Todas las aplicaciones");
    setView("all");
    setMenu(null);
  };
  const filteredApps = applications.filter(
    (app) =>
      (view !== "favorites" || favorites.includes(app.id)) &&
      (category === "Todas las aplicaciones" || app.category === category) &&
      `${app.name} ${app.description}`
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes(
          query
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase(),
        ),
  );
  const openApp = (app: Application) =>
    app.href ? window.location.assign(app.href) : setModal({ type: "app", app });

  return (
    <div className="portal">
      <header className="site-header">
        <div className="masthead">
          <div className="masthead-art" />
          <div className="masthead-content">
            <button className="brand-button" onClick={reset} aria-label="Cadtoner, ir al inicio">
              <Brand />
            </button>
            <span className="brand-divider" />
            <button className="product-brand" onClick={reset}>
              APP AURO
            </button>
            <span className="department">
              <span />
              SP Matrix Departamentos
            </span>
            <div className="header-account">
              <span>Portal de colaboradores</span>
              <div className="avatar">
                <Icon name="user" size={19} />
              </div>
            </div>
          </div>
        </div>
        <div className="navigation" ref={menuRef}>
          <nav className="nav-content" aria-label="Navegación principal">
            <button
              className={`nav-item ${view === "all" && category === categories[0] ? "active" : ""}`}
              onClick={reset}
            >
              <Icon name="home" size={21} />
              <span>Inicio</span>
            </button>
            <div className="nav-dropdown">
              <button
                className={`nav-item ${menu === "apps" || category !== categories[0] ? "selected" : ""}`}
                aria-expanded={menu === "apps"}
                onClick={() => setMenu(menu === "apps" ? null : "apps")}
              >
                <Icon name="grid" size={20} />
                <span>Aplicaciones</span>
                <Icon name="chevron" size={12} className="rotate-90" />
              </button>
              {menu === "apps" && (
                <div className="dropdown category-menu">
                  <p>EXPLORAR POR ÁREA</p>
                  {categories.map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setCategory(item);
                        setView("all");
                        setMenu(null);
                      }}
                    >
                      <span>{item}</span>
                      {item === category && <Icon name="check" size={16} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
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
            </button>
            <div className="nav-spacer" />
            <div className="nav-dropdown">
              <button
                className={`nav-item ${menu === "notifications" ? "selected" : ""}`}
                aria-expanded={menu === "notifications"}
                aria-label={`Notificaciones, ${notifications.length} sin leer`}
                onClick={() => setMenu(menu === "notifications" ? null : "notifications")}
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
              className="nav-item"
              onClick={() => {
                setModal({ type: "help" });
                setMenu(null);
              }}
            >
              <Icon name="help" size={20} />
              <span>Ayuda</span>
            </button>
            <span className="nav-separator" />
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
          </nav>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome" aria-labelledby="welcome-title">
          <div className="welcome-copy">
            <div className="welcome-icon">
              <Icon name="monitor" size={31} />
            </div>
            <div>
              <h1 id="welcome-title">
                Bienvenido a la plataforma de aplicaciones <span>CADTONER</span>
              </h1>
              <p>Accede a los sistemas y herramientas de gestión de la empresa.</p>
            </div>
          </div>
          <div className="search-field">
            <Icon name="search" size={19} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar aplicación..."
              aria-label="Buscar aplicación"
            />
            {query ? (
              <button aria-label="Limpiar búsqueda" onClick={() => setQuery("")}>
                <Icon name="close" size={16} />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </div>
        </section>

        <section className="applications-section" aria-labelledby="applications-title">
          <div className="section-heading">
            <div>
              <span className="section-indicator" />
              <h2 id="applications-title">{view === "favorites" ? "Mis favoritos" : category}</h2>
              <span className="app-count">{filteredApps.length}</span>
            </div>
            <span className="section-caption">
              {view === "favorites"
                ? "Tus herramientas a un clic"
                : "Todo lo que necesitas, en un solo lugar"}
            </span>
          </div>
          <div className="applications-grid">
            {filteredApps.map((app) => (
              <article
                className={`application-card ${app.color} ${app.id === "tramites" ? "tramites" : ""}`}
                key={app.id}
              >
                <button
                  className="application-link"
                  onClick={() => openApp(app)}
                  aria-label={`Abrir ${app.name}`}
                >
                  <div className={`application-art ${app.branded ? "branded" : ""}`}>
                    {app.branded && <Brand small />}
                    <Icon
                      name={app.icon}
                      size={44}
                      className={app.id === "gerencial" ? "gear-icon" : ""}
                    />
                  </div>
                  <div className="application-copy">
                    <h3>{app.name}</h3>
                    {app.id !== "tramites" && <p>{app.description}</p>}
                    {app.id === "tramites" && <span className="tramites-line" />}
                  </div>
                  <span className="application-arrow">
                    <Icon name="chevron" size={15} />
                  </span>
                </button>
                <button
                  className={`favorite-button ${favorites.includes(app.id) ? "is-favorite" : ""}`}
                  aria-label={`${favorites.includes(app.id) ? "Quitar" : "Añadir"} ${app.name} ${favorites.includes(app.id) ? "de" : "a"} favoritos`}
                  aria-pressed={favorites.includes(app.id)}
                  onClick={() => toggleFavorite(app.id)}
                >
                  <Icon name="star" size={15} />
                </button>
              </article>
            ))}
          </div>
          {filteredApps.length === 0 && (
            <div className="empty-state">
              <div>
                <Icon name={view === "favorites" && !query ? "star" : "search"} size={30} />
              </div>
              <h3>
                {view === "favorites" && !query
                  ? "Tus favoritos empiezan aquí"
                  : "No encontramos aplicaciones"}
              </h3>
              <p>
                {view === "favorites" && !query
                  ? "Selecciona la estrella de una aplicación para tenerla siempre a la mano."
                  : "Prueba con otro nombre o explora todas las aplicaciones."}
              </p>
              <button className="primary-button" onClick={reset}>
                Ver todas las aplicaciones
                <Icon name="arrow" size={17} />
              </button>
            </div>
          )}
        </section>
        <footer className="footer">
          <span>
            CADTONER <span className="footer-dot">·</span> Plataforma de aplicaciones
          </span>
          <span>
            <span className="status-dot" />
            Tu espacio de trabajo conectado
          </span>
        </footer>
      </main>
      <div className="background-waves" aria-hidden="true">
        <div />
        <div />
        <div />
      </div>

      <dialog
        ref={modalRef}
        onCancel={() => setModal(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setModal(null);
        }}
        className="modal"
      >
        <button className="modal-close" onClick={() => setModal(null)} aria-label="Cerrar ventana">
          <Icon name="close" size={21} />
        </button>
        {modal?.type === "app" && (
          <>
            <div className={`modal-icon ${modal.app.color}`}>
              <Icon name={modal.app.icon} size={32} />
            </div>
            <span className="modal-eyebrow">{modal.app.category}</span>
            <h2>{modal.app.name}</h2>
            <p>{modal.app.description}</p>
            <div className="info-note">
              <Icon name="help" size={20} />
              <span>
                Vista previa del portal. El acceso a este módulo estará disponible cuando se
                configure su enlace.
              </span>
            </div>
            <button className="primary-button" onClick={() => toggleFavorite(modal.app.id)}>
              <Icon name="star" size={18} />
              {favorites.includes(modal.app.id) ? "Quitar de favoritos" : "Añadir a favoritos"}
            </button>
          </>
        )}
        {modal?.type === "help" && (
          <>
            <div className="modal-icon blue">
              <Icon name="help" size={32} />
            </div>
            <span className="modal-eyebrow">CENTRO DE AYUDA</span>
            <h2>Tu portal, más sencillo</h2>
            <p>Accede a las herramientas de CADTONER desde un solo lugar.</p>
            <div className="help-item">
              <Icon name="search" />
              <div>
                <h3>Encuentra tu aplicación</h3>
                <p>Busca por nombre o explora las áreas desde Aplicaciones.</p>
              </div>
            </div>
            <div className="help-item">
              <Icon name="star" />
              <div>
                <h3>Crea tu acceso rápido</h3>
                <p>
                  Marca la estrella de una aplicación y consúltala en Favoritos durante esta sesión.
                </p>
              </div>
            </div>
            <div className="info-note">
              ¿Necesitas acceso a un sistema? Contacta al área de TI de tu departamento.
            </div>
          </>
        )}
        {modal?.type === "logout" && (
          <>
            <div className="modal-icon light">
              <Icon name="logout" size={30} />
            </div>
            <h2>Estás en una vista previa</h2>
            <p>
              Este portal aún no tiene una sesión de usuario conectada. El cierre de sesión se
              habilitará al integrar la autenticación.
            </p>
            <button className="primary-button" onClick={() => setModal(null)}>
              Volver al portal
              <Icon name="arrow" size={17} />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
