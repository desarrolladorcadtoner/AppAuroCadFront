import { useEffect, useRef, useState } from "react";
import { applications, categories, type Application, type Category } from "./data/applications";
import HeaderCad from "./components/HeaderCad";
import { Icon } from "./components/Icon";
import Navegation from "./components/Navegation";
import SectionCard from "./components/SectionCard";
import ModalMessage from "./components/ModalMessage";

type Modal = { type: "app"; app: Application } | { type: "help" } | { type: "logout" } | null;

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("Todas las aplicaciones");
  const [view, setView] = useState<"all" | "favorites">("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [menu, setMenu] = useState<"apps" | "notifications" | "profile" | null>(null);
  const [modal, setModal] = useState<Modal>(null);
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
      <div className="background-waves" aria-hidden="true">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}
