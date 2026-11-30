import type { Application } from "../data/applications";
import Brand from "./Brand";
import { Icon } from "./Icon";

interface CardProps {
    app: Application;
    isFavorite: boolean;
    onOpen: (app: Application) => void;
    onToggleFavorite: (id: number) => void;
}

// Tarjeta visual que delega la apertura de la aplicación en App.
export default function Card({ app, isFavorite, onOpen, onToggleFavorite }: CardProps) {
    return (
        <article className={`application-card ${app.color} ${app.id === 16 ? "tramites" : ""}`}>
            <button
                className="application-link"
                onClick={() => onOpen(app)}
                aria-label={`Abrir ${app.name}`}
            >
                <div className={`application-art ${app.branded ? "branded" : ""}`}>
                    {app.branded && <Brand />}
                    <Icon name={app.icon} size={44} />
                </div>
                <div className="application-copy">
                    <h3>{app.name}</h3>
                    {app.description && <p>{app.description}</p>}
                    
                </div>
                <span className="application-arrow">
                    <Icon name="chevron" size={15} />
                </span>
            </button>

            {/* <button
                className={`favorite-button ${isFavorite ? "is-favorite" : ""}`}
                aria-label={`${isFavorite ? "Quitar" : "Añadir"} ${app.name} ${
                    isFavorite ? "de" : "a"
                } favoritos`}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(app.id)}
            >
                <Icon name="star" size={15} />
            </button>*/}
        </article>
    );
}
