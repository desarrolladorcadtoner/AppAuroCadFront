import type { Application, Category } from "../data/applications";
import Card from "./Card";
import { Icon } from "./Icon";

interface SectionCardProps {
    query: string;
    setQuery: (query: string) => void;
    apps: Application[];
    view: "all" | "favorites";
    category: Category;
    favorites: number[];
    reset: () => void;
    // Mensaje exacto del API cuando el departamento seleccionado no tiene menús.
    emptyMessage?: string | null;
    onOpenApp: (app: Application) => void;
    onToggleFavorite: (id: number) => void;
}

// Presenta bienvenida, búsqueda, catálogo y estado vacío.
export default function SectionCard({
    query,
    setQuery,
    apps,
    view,
    category,
    favorites,
    reset,
    emptyMessage = null,
    onOpenApp,
    onToggleFavorite,
}: SectionCardProps) {
    return (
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
                <div className="applications-grid">
                    {apps.map((app) => (
                        <Card
                            key={app.id}
                            app={app}
                            isFavorite={favorites.includes(app.id)}
                            onOpen={onOpenApp}
                            onToggleFavorite={onToggleFavorite}
                        />
                    ))}
                </div>
                {/* El estado vacío del departamento muestra solo el mensaje del servidor. */}
                {emptyMessage && (
                    <div className="empty-state department-empty-state" role="status">
                        <p>{emptyMessage}</p>
                    </div>
                )}
                {!emptyMessage && apps.length === 0 && (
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
            </footer>
        </main>
    );
}
