import type { Application } from "../data/applications";
import Brand from "./Brand";
import { Icon } from "./Icon";

interface CardProps {
    app: Application;
    isFavorite: boolean;
    onOpen: (app: Application) => void;
    onToggleFavorite: (id: string) => void;
}

export default function Card({ app, isFavorite, onOpen, onToggleFavorite }: CardProps) {

    const abrirUrl = async () => {
        const nuevaVentana = window.open(
            "about:blank",
            "_blank",
            "popup=yes,width=1500,height=800"
        );

        if (!nuevaVentana) {
            alert("No se pudo abrir la ventana. Por favor, permite ventanas emergentes en tu navegador.");
            return;
        }
        try {
            //Aqui agregartemos la api que trae la url de la aplicacion y la abrimos en la nueva ventana
            /*const response = await fetch("https://cadtonerdistribuidores.com/");
            const data = await response.json();*/

           // nuevaVentana.location.href = data.url;

            nuevaVentana.location.href = "https://cadtonerdistribuidores.com/";
        } catch (error) {
            nuevaVentana.close();
            console.error("Error al abrir la URL:", error);
        }
    }

    return (
        <article
            className={`application-card ${app.color} ${app.id === "tramites" ? "tramites" : ""}`}
        >
            <button
                className="application-link"
                //onClick={() => onOpen(app)}
                onClick={abrirUrl}
                aria-label={`Abrir ${app.name}`}
            >
                <div className={`application-art ${app.branded ? "branded" : ""}`}>
                    {app.branded && <Brand />}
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
