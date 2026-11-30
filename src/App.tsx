import { useEffect, useRef, useState } from "react";
import { applications, categories, type Application, type Category } from "./data/applications";
import { menuApps } from "./services/dataEmergente";
import HeaderCad from "./components/HeaderCad";
import Navegation from "./components/Navegation";
import SectionCard from "./components/SectionCard";
import ModalMessage from "./components/ModalMessage";

type Modal = { type: "app"; app: Application } | { type: "help" } | { type: "logout" } | null;

// Estado central y composición de las secciones principales del portal.
export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("Todas las aplicaciones");
  const [view, setView] = useState<"all" | "favorites">("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [menu, setMenu] = useState<"apps" | "notifications" | "profile" | null>(null);
  const [modal, setModal] = useState<Modal>(null);
  const [appCatalog, setAppCatalog] = useState<Application[]>(applications);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Evita actualizar el estado si el componente se desmonta antes de recibir la respuesta.
    let cancelled = false;

    // Solicita el menú una vez al montar App; el API proporciona descripciones y enlaces.
    const loadMenuApps = async () => {
      try {
        const data = await menuApps();
        // Indexa la respuesta por MenuId para encontrar cada aplicación usando su id local.
        const menuById = new Map(data.menus.map((item) => [item.MenuId, item]));

        // Ignora la respuesta tardía si el efecto ya se limpió.
        if (cancelled) return;

        // Conserva los metadatos visuales locales y completa descripción y URL con el API.
        setAppCatalog(
          applications.map((app) => {
            const remoteApp = menuById.get(app.id);
            // Sin coincidencia de ID, conserva la aplicación sin datos remotos.
            if (!remoteApp) return app;

            return {
              ...app,
              description: remoteApp.MenuDescripcion?.trim() || undefined,
              href: remoteApp.MenuUrl?.trim() || undefined,
            };
          }),
        );
      } catch (error) {
        // La lista base sigue visible aunque el API no responda.
        console.error("No se pudo cargar el menú de aplicaciones.", error);
      }
    };

    // Inicia la promesa sin convertir el efecto en async; React recibe la limpieza.
    void loadMenuApps();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // Cierra los menús al pulsar fuera de la navegación o presionar Escape.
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

  // Usa el estado más reciente para añadir o quitar el ID de favoritos.
  const toggleFavorite = (id: number) =>
    setFavorites((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  // Restablece la búsqueda, categoría, vista y menú al inicio.
  const reset = () => {
    setQuery("");
    setCategory("Todas las aplicaciones");
    setView("all");
    setMenu(null);
  };
  // Filtra por favoritos y categoría; la búsqueda ignora acentos y mayúsculas.
  const filteredApps = appCatalog.filter(
    (app) =>
      (view !== "favorites" || favorites.includes(app.id)) &&
      (category === "Todas las aplicaciones" || app.category === category) &&
      `${app.name} ${app.description ?? ""}`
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
  // Abre el enlace recibido del API o muestra el modal si la aplicación no tiene URL.
  const openApp = (app: Application) => {
    if (!app.href) {
      setModal({ type: "app", app });
      return;
    }

    const popup = window.open(app.href, "_blank", "popup=yes,width=1500,height=800");
    if (!popup) alert("Permite las ventanas emergentes en tu navegador.");
  };

  return (
    <div className="portal">
      <HeaderCad reset={reset} />
      <Navegation
        reset={reset}
        menuRef={menuRef}
        view={view}
        setView={setView}
        category={category}
        setCategory={setCategory}
        categories={categories}
        favorites={favorites}
        menu={menu}
        setMenu={setMenu}
        setModal={setModal}
      />
      <SectionCard
        query={query}
        setQuery={setQuery}
        apps={filteredApps}
        view={view}
        category={category}
        favorites={favorites}
        reset={reset}
        onOpenApp={openApp}
        onToggleFavorite={toggleFavorite}
      />
      <ModalMessage modal={modal} setModal={setModal} favorites={favorites} toggleFavorite={toggleFavorite} />
      <div className="background-waves" aria-hidden="true">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}
