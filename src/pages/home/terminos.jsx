import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { RiHome6Line } from "react-icons/ri";
import { FaBook } from "react-icons/fa";
import { BsShieldCheck } from "react-icons/bs";
import Sidebar from "../../components/shared/Sidebar";

const Terminos = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [logoUrl, setLogoUrl] = useState(null);
  const [data, setData] = useState(null);
  const [empresa, setEmpresa] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    fetch("https://apigl.cartavirtual.shop/api/recursos-empresa")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.logo_url) {
          const url = `https://apigl.cartavirtual.shop/${data.logo_url}`;
          setLogoUrl(url);
          const favicon = document.querySelector("link[rel='icon']") || document.createElement("link");
          favicon.rel = "icon";
          favicon.href = url;
          document.head.appendChild(favicon);
        }
      })
      .catch((err) => console.error("Error obteniendo logo:", err));
  }, []);

  useEffect(() => {
    fetch("https://apigl.cartavirtual.shop/api/terminos")
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener los términos");
        return res.json();
      })
      .then((data) => { setData(data); setLoading(false); })
      .catch((err) => { setError("No se pudieron cargar los términos y condiciones."); setLoading(false); });
  }, []);

  useEffect(() => {
    fetch("https://apigl.cartavirtual.shop/api/empresa")
      .then((res) => res.json())
      .then((empresaData) => {
        setEmpresa(empresaData);
        document.title = `${empresaData.nombre} / Términos y Condiciones`;
      })
      .catch((err) => console.error("Error cargando empresa:", err));
  }, []);

  useEffect(() => {
    if (logoUrl && empresa) {
      const timer = setTimeout(() => setShowSplash(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [logoUrl, empresa]);

  if (showSplash) {
    return (
      <div className="flex items-center justify-center h-screen w-screen bg-black">
        {logoUrl ? (
          <img src={logoUrl} alt="Logo empresa" className="w-44 h-auto" />
        ) : (
          <div className="w-12 h-12 border-4 border-gray-700 border-t-red-600 rounded-full animate-spin" />
        )}
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#111111] text-gray-100">
      <Sidebar showMenu={showMenu} darkMode={true} />

      <div className="lg:px-32 pb-24 lg:pb-10">
        <div className="p-4 md:p-8">
          <nav className="lg:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 flex items-center justify-between w-[88%] h-16 z-30 rounded-3xl shadow-xl backdrop-blur-md border bg-[#1a1a1a]/95 border-red-900">
            <button
              onClick={() => navigate("/home")}
              aria-label="Inicio"
              className={
                "flex items-center justify-center flex-1 h-full transition-all rounded-none " +
                (location.pathname === "/home"
                  ? "bg-red-600 text-white rounded-l-3xl"
                  : "hover:bg-red-600 hover:text-white hover:rounded-l-3xl")
              }
            >
              <RiHome6Line className="text-2xl" />
            </button>

            <button
              onClick={() => navigate("/terminos")}
              aria-label="Términos"
              className={
                "flex items-center justify-center flex-1 h-full transition-all rounded-none " +
                (location.pathname === "/terminos"
                  ? "bg-red-600 text-white"
                  : "hover:bg-red-600 hover:text-white")
              }
            >
              <FaBook className="text-2xl" />
            </button>

            <button
              onClick={() => navigate("/politicas")}
              aria-label="Privacidad"
              className={
                "flex items-center justify-center flex-1 h-full transition-all rounded-none " +
                (location.pathname === "/politicas"
                  ? "bg-red-600 text-white rounded-r-3xl"
                  : "hover:bg-red-600 hover:text-white hover:rounded-r-3xl")
              }
            >
              <BsShieldCheck className="text-2xl" />
            </button>
          </nav>

          <div className="mt-4 md:mt-2">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
              <div className="mb-6 md:mb-0">
                <h1 className="text-3xl md:text-4xl font-bold mb-1 text-red-500">
                  {data ? data.titulo : "Términos y Condiciones"}
                </h1>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#1a1a1a] border border-gray-800 text-gray-200">
              {loading && <p className="text-center text-gray-500">Cargando términos...</p>}
              {error && <p className="text-center text-red-500 font-semibold">{error}</p>}
              {!loading && !error && data && (
                <div
                  className="text-[15.5px] leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: data.descripcion
                      .replace(/\n/g, "<br />")
                      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
                  }}
                />
              )}
            </div>
          </div>

          <footer className="py-6 text-center text-sm mt-10 text-gray-400">
            <p>© {new Date().getFullYear()} {empresa ? empresa.nombre : "Cargando..."}. Todos los derechos reservados.</p>
            {empresa && (
              <p className="mt-2 text-gray-500 text-xs max-w-xl mx-auto">{empresa.ubicacion}</p>
            )}
            <div className="flex justify-center gap-4 mt-2">
              <a href="/terminos" className="text-red-500 font-medium">Términos de Servicio</a>
              <span>•</span>
              <a href="/politicas" className="hover:text-red-500 transition-colors">Política de Privacidad</a>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Terminos;