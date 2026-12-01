interface CharacterPopupProps {
    image: string;
    text?: string;
    onClose?: () => void;
}

// Muestra un personaje con un bocadillo (viñeta) de texto durante unos segundos.
export default function CharacterPopup({ image, text, onClose }: CharacterPopupProps) {
    return (
        <div className="character-popup" role="status" aria-live="polite" onClick={onClose}>
            <div className="character-popup-card">
                {text ? (
                    <div className="character-popup-bubble">
                        <span className="character-popup-text">{text}</span>
                    </div>
                ) : null}
                <img className="character-popup-image" src={image} alt="" aria-hidden="true" />
            </div>
        </div>
    );
}
