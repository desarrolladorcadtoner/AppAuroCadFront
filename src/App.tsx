import { useEffect, useRef, useState } from "react";
import { applications, categories, type Application, type Category } from "./data/applications";
import { menuApps } from "./services/dataEmergente";
import { menuPorDepartamento } from "./services/departamento";
import HeaderCad from "./components/HeaderCad";
import Navegation from "./components/Navegation";
import SectionCard from "./components/SectionCard";
import ModalMessage from "./components/ModalMessage";
import CharacterPopup from "./components/CharacterPopup";

type Modal = { type: "app"; app: Application } | { type: "help" } | { type: "logout" } | null;

// Mantiene el estado global del portal y conecta sus componentes principales.
export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("Todas las aplicaciones");
  const [view, setView] = useState<"all" | "favorites">("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [menu, setMenu] = useState<"apps" | "notifications" | "profile" | null>(null);
  const [modal, setModal] = useState<Modal>(null);
  const [characterPopup, setCharacterPopup] = useState<{ text: string; image: string } | null>(null);
  const characterToggle = useRef(0);
  // Guarda las tarjetas del catálogo general que tienen descripción y URL del API.
  const [appCatalog, setAppCatalog] = useState<Application[]>([]);
  // null significa que no hay filtro; [] significa que el departamento no tiene menús.
  const [departmentApps, setDepartmentApps] = useState<Application[] | null>(null);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<number | null>(null);
  const [emptyDepartmentMessage, setEmptyDepartmentMessage] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // Permite ignorar una respuesta si el usuario selecciona otro departamento antes de recibirla.
  const departmentRequestId = useRef(0);

  useEffect(() => {
    let cancelled = false;

    // Carga descripciones y enlaces para el catálogo completo al abrir el portal.
    const loadMenuApps = async () => {
      try {
        const data = await menuApps();
        // Indexa los menús por MenuId para relacionarlos rápidamente con el catálogo local.
        const menuById = new Map(data.menus.map((item) => [item.MenuId, item]));

        // Evita actualizar el estado si el componente se desmontó durante la petición.
        if (cancelled) return;

        setAppCatalog(
          applications.flatMap((app) => {
            const remoteApp = menuById.get(app.id);
            const description = remoteApp?.MenuDescripcion?.trim();
            const href = remoteApp?.MenuUrl?.trim();

            // Solo incluye tarjetas que tengan descripción y URL recibidas del API.
            if (!description || !href) return [];

            // Combina los datos visuales locales con la información completa del API.
            return [{ ...app, description, href }];
          }),
        );
      } catch (error) {
        // Si falla esta consulta, no muestra tarjetas sin verificar con el API.
        console.error("No se pudo cargar el menú de aplicaciones.", error);
      }
    };

    // Inicia la petición y deja que React reciba la función de limpieza del efecto.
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

  // Cierra automáticamente el popup de personaje a los 3 segundos.
  useEffect(() => {
    if (!characterPopup) return;
    const timer = setTimeout(() => setCharacterPopup(null), 3000);
    return () => clearTimeout(timer);
  }, [characterPopup]);

  // Alterna entre las dos imágenes del personaje y muestra el bocadillo.
  const showCharacter = (text: string) => {
    const images = ["/images/Dany_ayuda.png", "/images/Alexis_yatevi.png"];
    const image = images[characterToggle.current % images.length];
    characterToggle.current += 1;
    setCharacterPopup({ text, image });
  };

  // Usa el estado más reciente para añadir o quitar el ID de favoritos.
  const toggleFavorite = (id: number) =>
    setFavorites((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );

  // Vuelve al catálogo completo y limpia la selección y los filtros.
  const reset = () => {
    departmentRequestId.current += 1;
    setDepartmentApps(null);
    setSelectedDepartmentId(null);
    setEmptyDepartmentMessage(null);
    setQuery("");
    setCategory("Todas las aplicaciones");
    setView("all");
    setMenu(null);
  };

  // Solicita al API y muestra únicamente los menús del departamento elegido.
  const selectDepartment = async (idDepartamento: number) => {
    const requestId = ++departmentRequestId.current;
    setSelectedDepartmentId(idDepartamento);
    setEmptyDepartmentMessage(null);
    setQuery("");
    setCategory(categories[0]);
    setView("all");

    try {
      const response = await menuPorDepartamento(idDepartamento);
      // Descarta la respuesta si ya se inició una consulta más reciente.
      if (requestId !== departmentRequestId.current) return;

      // El catálogo local aporta nombre, icono, color y categoría que el API no envía.
      const localAppsById = new Map(applications.map((app) => [app.id, app]));
      // El API devuelve la lista dentro de data.menus; esa lista define qué tarjetas mostrar.
      const menus = response.data.menus ?? [];
      const selectedApps = menus.flatMap((item) => {
        const description = item.MenuDescripcion?.trim();
        const href = item.MenuUrl?.trim();

        // Omite los menús del departamento si el API no envía descripción o URL.
        if (!description || !href) return [];

        const localApp = localAppsById.get(item.MenuId);
        // Combina el contenido del API con la apariencia local o valores visuales genéricos.
        return [{
          id: item.MenuId,
          name: localApp?.name ?? description,
          description,
          href,
          icon: localApp?.icon ?? "folder",
          color: localApp?.color ?? "gray",
          category: localApp?.category ?? "Operaciones",
          branded: localApp?.branded,
        } satisfies Application];
      });

      setDepartmentApps(selectedApps);
      if (menus.length === 0) {
        // Muestra el mensaje recibido sin añadirle texto cuando el API no devuelve menús.
        setEmptyDepartmentMessage(
          response.message ?? "Tu departamento aún no cuenta con menús asignados.",
        );
      }
    } catch (error) {
      // Si falla la consulta, quita el filtro y conserva visible el catálogo completo.
      if (requestId !== departmentRequestId.current) return;
      console.error("No se pudieron cargar los menús del departamento.", error);
      setSelectedDepartmentId(null);
      setDepartmentApps(null);
    }
  };

  // Usa los menús del departamento o, si no hay selección, todos los del portal.
  const catalog = departmentApps ?? appCatalog;
  // Filtra por favoritos y categoría; la búsqueda ignora acentos y mayúsculas.
  const filteredApps = catalog.filter(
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

  // Abre el enlace del API o muestra la vista previa si la aplicación no tiene URL.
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
        selectedDepartmentId={selectedDepartmentId}
        onSelectDepartment={selectDepartment}
        helpOpen={modal?.type === "help"}
        onShowCharacter={showCharacter}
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
        emptyMessage={emptyDepartmentMessage}
      />
      <ModalMessage modal={modal} setModal={setModal} favorites={favorites} toggleFavorite={toggleFavorite} />
      {characterPopup && (
        <CharacterPopup
          image={characterPopup.image}
          text={characterPopup.text}
          onClose={() => setCharacterPopup(null)}
        />
      )}
      <div className="background-waves" aria-hidden="true">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}
