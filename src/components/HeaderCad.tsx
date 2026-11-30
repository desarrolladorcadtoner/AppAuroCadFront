import { useState } from "react";
import { Icon } from "./Icon";

interface HeaderCadProps {
    reset: () => void;   
}
// Encabezado de marca; sus botones regresan al inicio.
function HeaderCad({ reset }: HeaderCadProps) {
    

    return (
        <header className="header-cad">
            <header className="site-header">
                <div className="masthead">
                    <div className="masthead-art" />
                    <div className="masthead-content">
                        <button className="brand-button" onClick={reset} aria-label="Cadtoner, ir al inicio">
                            <span className="w-26">
                                <img src="/public/images/logo-cadtoner.png" alt="Logo Cadtoner" />
                            </span>
                        </button>
                        <span className="brand-divider" />
                        <button className="product-brand" onClick={reset}>
                            APP AURO
                        </button>
                        <span className="department">
                            <span />
                            SP Matrix Departamentos
                        </span>
                    </div>
                </div>
                
            </header>
        </header>
    );
}
export default HeaderCad;