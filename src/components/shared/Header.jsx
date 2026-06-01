import React, { useEffect, useState, useRef } from "react";
import {
  RiSearch2Line,
  RiPhoneLine,
  RiMapPin2Line,
  RiArrowDownSLine,
  RiArrowUpSLine,
} from "react-icons/ri";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Header = ({ darkMode, selectedCategory, onSelectCategory, onSearch, showOrder, logoUrl }) => {
  const [categories, setCategories] = useState([]);
  const [empresa, setEmpresa] = useState({
    nombre: "",
    telefono: "",
    ubicacion: "",
    facebook_url: "",
    instagram_url: "",
    tiktok_url: "",
  });
  const [showInfo, setShowInfo] = useState(false);
  const categoryRef = useRef(null);
  const [showDots, setShowDots] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

useEffect(() => {
  Promise.all([
    fetch("https://apigl.cartavirtual.shop/api/categorias").then((r) => r.json()),
    fetch("https://apigl.cartavirtual.shop/api/empresa").then((r) => r.json()),
  ])
    .then(([cats, data]) => {
      setCategories(cats);
      if (data) {
        setEmpresa({
          nombre: data.nombre || "",
          telefono: data.telefono || "",
          ubicacion: data.ubicacion || "",
          facebook_url: data.facebook_url || "",
          instagram_url: data.instagram_url || "",
          tiktok_url: data.tiktok_url || "",
        });
      }
    })
    .catch((err) => console.error("Error:", err));
}, []);

  useEffect(() => {
    const container = categoryRef.current;
    if (!container) return;

    const handleScroll = () => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      setScrollPosition(maxScroll > 0 ? container.scrollLeft / maxScroll : 0);
    };

    const checkScroll = () => setShowDots(container.scrollWidth > container.clientWidth);

    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkScroll);
    checkScroll();

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [categories]);

  const handleSelectCategory = (cat) => {
    onSelectCategory(cat);
    if (cat === "Todos" && categoryRef.current) {
      categoryRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  return (
    <header>
      {!showOrder && (
        <div
          className="md:hidden fixed top-0 left-1/2 transform -translate-x-1/2 z-50 flex items-center justify-center text-white rounded-b-full py-3 w-[95%] transition-colors duration-300 ease-in-out"
          style={{ background: "linear-gradient(90deg, #dc2626, #b91c1c)" }}
        >
          <h1 className="text-center uppercase special-gothic-expanded-one-regular" style={{ fontSize: "28px" }}>
            {empresa.nombre || ""}
          </h1>
        </div>
      )}

      <div className="md:hidden h-16" />

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4 text-gray-900">
     <div className="pt-2 hidden md:flex md:flex-row md:items-center md:justify-between w-full">
  {/* Logo a la izquierda */}
  {logoUrl && (
    <img
      src={logoUrl}
      alt="Logo"
      className="w-40 h-40 object-contain"
    />
  )}

  {/* Línea divisoria */}
  <div className="w-1 h-24 rounded-full mx-6" style={{ background: "linear-gradient(180deg, #dc2626, #dc2626)" }} />

  <div className="mr-auto">
   <p className="text-gray-900 text-xl font-bold uppercase tracking-widest mb-1">
  Bienvenidos a
</p>
<h1 className="uppercase leading-tight font-black" style={{ fontSize: "35px", fontFamily: "'Anton', sans-serif" }}>
  {empresa.nombre
    ? empresa.nombre.split(" ").map((palabra, i) => (
        <span key={i} style={{ color: "#dc2626" }}>{palabra} </span>
      ))
    : ""}
</h1>
  </div>
</div>

        <div className="md:hidden px-4 mt-10 mb-3">
          <div className="relative">
            <RiSearch2Line className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              onChange={(e) => onSearch(e.target.value)}
              className="w-full py-2 pl-10 pr-4 rounded-lg outline-none bg-white text-gray-800 border border-gray-300 placeholder-gray-400 shadow-sm"
              placeholder="Buscar producto..."
            />
          </div>
        </div>
      </div>

      {/* Botón ver información - solo móvil */}
      <div className="mb-4 flex justify-start md:hidden">
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="flex items-center gap-2 text-sm font-medium transition text-gray-600 hover:text-gray-900"
        >
          {showInfo
            ? <RiArrowUpSLine className="text-lg text-red-600" />
            : <RiArrowDownSLine className="text-lg text-red-600" />}
          {showInfo ? "Ocultar información" : "Ver información"}
        </button>
      </div>

      {/* Info */}
      <div className={`${showInfo ? "flex" : "hidden"} md:flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 transition-all duration-300 ease-in-out text-gray-700`}>
        <div className="flex flex-col items-start text-sm">
          <div className="flex items-center gap-2 mb-1">
            <RiPhoneLine className="text-lg text-red-600 flex-shrink-0" />
            <span><strong>Teléfono:</strong> {empresa.telefono || "No disponible"}</span>
          </div>
          <div className="flex items-center gap-2">
            <RiMapPin2Line className="text-lg text-red-600 flex-shrink-0" />
            <span><strong>Ubicación:</strong> {empresa.ubicacion || "No registrada"}</span>
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-3 sm:hidden w-full">
          {empresa.facebook_url && (
            <a href={empresa.facebook_url} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 text-xl transition">
              <FaFacebookF />
            </a>
          )}
          {empresa.instagram_url && (
            <a href={empresa.instagram_url} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 text-xl transition">
              <FaInstagram />
            </a>
          )}
          {empresa.tiktok_url && (
            <a href={empresa.tiktok_url} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 text-xl transition">
              <FaTiktok />
            </a>
          )}
        </div>
      </div>

      {/* Categorías móvil */}
      <nav
        ref={categoryRef}
        className="md:hidden flex overflow-x-auto overflow-y-hidden whitespace-nowrap items-center gap-4 border-b border-gray-200 pb-2 scrollbar-hide touch-pan-x"
      >
        <button
          onClick={() => handleSelectCategory("Todos")}
          className={`relative py-2 px-5 rounded-full transition-all duration-300 flex-shrink-0 ${
            selectedCategory === "Todos"
              ? "bg-red-600 text-white font-semibold"
              : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          Todos
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id_categoria}
            onClick={() => handleSelectCategory(cat.id_categoria)}
            className={`relative py-2 px-5 rounded-full transition-all duration-300 flex-shrink-0 ${
              selectedCategory === cat.id_categoria
                ? "bg-red-600 text-white font-semibold"
                : "bg-transparent text-gray-600 hover:bg-red-600 hover:text-white"
            }`}
          >
            {cat.nombre}
          </button>
        ))}
      </nav>

      {/* Dots móvil */}
      {showDots && (
        <div className="md:hidden flex justify-center mt-2 mb-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                Math.round(scrollPosition * 2) === i ? "bg-red-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}

      {/* Categorías desktop */}
      <div className="hidden md:grid grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 mt-4">
        <button
          onClick={() => handleSelectCategory("Todos")}
          className={`flex flex-col items-center justify-center py-3 px-4 rounded-xl border-2 transition-all duration-300 font-semibold text-sm ${
            selectedCategory === "Todos"
              ? "bg-red-600 border-red-600 text-white shadow-lg shadow-red-200"
              : "bg-white border-gray-200 text-gray-700 hover:border-red-400 hover:text-red-600"
          }`}
        >
          <span className="text-2xl mb-1">🍽️</span>
          <span className="mt-1">Todos</span>
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id_categoria}
            onClick={() => handleSelectCategory(cat.id_categoria)}
            className={`flex flex-col items-center justify-center py-3 px-4 rounded-xl border-2 transition-all duration-300 font-semibold text-sm ${
              selectedCategory === cat.id_categoria
                ? "bg-red-600 border-red-600 text-white shadow-lg shadow-red-200"
                : "bg-white border-gray-200 text-gray-700 hover:border-red-400 hover:text-red-600"
            }`}
          >
            {cat.imagen_url ? (
              <img
                src={`https://apigl.cartavirtual.shop/${cat.imagen_url.replace(/^\//, "")}`}
                alt={cat.nombre}
                className="w-10 h-10 object-cover rounded-lg mb-1"
                onError={(e) => (e.target.style.display = "none")}
              />
            ) : (
              <span className="text-2xl mb-1">🍽️</span>
            )}
            <span className="text-center leading-tight">{cat.nombre}</span>
          </button>
        ))}
      </div>
    </header>
  );
};

export default Header;