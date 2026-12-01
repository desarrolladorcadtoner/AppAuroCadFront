import { Dispatch, SetStateAction, useEffect, useRef } from "react";
import { Icon } from "./Icon";
import { Application } from "@/data/applications";

// Tipos de contenido que puede mostrar el diálogo.
export type ModalState =
    | { type: "app"; app: Application }
    | { type: "help" }
    | { type: "logout" }
    | null;

interface ModalCadProps {
    modal: ModalState;
    setModal: Dispatch<SetStateAction<ModalState>>;
    favorites: number[];
    toggleFavorite: (id: number) => void;
}

// Diálogo para detalles de aplicaciones, ayuda y cierre de sesión.
function ModalMessage({ modal, setModal, favorites, toggleFavorite }: ModalCadProps) {

    const modalRef = useRef<HTMLDialogElement>(null);
    const lastFocused = useRef<HTMLElement | null>(null);

    // Sincroniza el estado React con el diálogo nativo y restaura el foco.
    useEffect(() => {
        const dialog = modalRef.current;

        if (!dialog) return;

        if (modal) {
            lastFocused.current = document.activeElement as HTMLElement;

            if (!dialog.open) {
                dialog.showModal();
            }
        } else {
            if (dialog.open) {
                dialog.close();
            }

            lastFocused.current?.focus();
        }
    }, [modal]);

    return (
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
                    <img
                        className="modal-help-image"
                        src="/images/Dany_ayuda.png"
                        alt="Ayuda"
                    />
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
                    {/*<div className="help-item">
                        <Icon name="star" />
                        <div>
                            <h3>Crea tu acceso rápido</h3>
                            <p>
                                Marca la estrella de una aplicación y consúltala en Favoritos durante esta sesión.
                            </p>
                        </div>
                    </div>*/}
                    <div className="info-note">
                        ¿Necesitas acceso a un sistema? Contacta al área de Sistemas.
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
    )
}
export default ModalMessage;




//COmo declararlo en app

{/* <ModalMessage
        modal={modal}
        setModal={setModal}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
      */}