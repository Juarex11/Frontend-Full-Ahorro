import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { RiHome6Line, RiTimeLine, RiShoppingCart2Line } from "react-icons/ri";
import { FaBook, FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";
import { BsShieldCheck } from "react-icons/bs";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import Sidebar from "../../components/shared/Sidebar";
import Car from "../../components/shared/Car1";
import Header from "../../components/shared/Header";
import Card from "../../components/shared/Card";
import { motion, AnimatePresence } from "framer-motion";

const Home = ({ addToCart, cart, setCart }) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [showOrder, setShowOrder] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [bannerUrl, setBannerUrl] = useState(null);
  const [logoUrl, setLogoUrl] = useState(null);
  const [horario, setHorario] = useState("");
  const [videoUrl, setVideoUrl] = useState(null);
  const [empresaNombre, setEmpresaNombre] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");
  const [tiktokUrl, setTiktokUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const [loading, setLoading] = useState(true);

  const videoRef = useRef(null);

  const slides = [];
  if (bannerUrl) slides.push({ type: "image", src: bannerUrl });
  if (videoUrl && videoUrl.includes("youtube"))
    slides.push({ type: "video", src: videoUrl });

  useEffect(() => {
    Promise.all([
      fetch("https://apigl.cartavirtual.shop/api/producto").then((r) => r.json()),
      fetch("https://apigl.cartavirtual.shop/api/recursos-empresa").then((r) => r.json()),
      fetch("https://apigl.cartavirtual.shop/api/empresa").then((r) => r.json()),
    ])
      .then(([productos, recursos, empresa]) => {
        setProducts(productos);
        if (recursos?.portada_url)
          setBannerUrl(`https://apigl.cartavirtual.shop/${recursos.portada_url}`);
        if (recursos?.logo_url)
          setLogoUrl(`https://apigl.cartavirtual.shop/${recursos.logo_url}`);
        if (empresa.nombre) setEmpresaNombre(empresa.nombre);
        if (empresa.horario) setHorario(empresa.horario);
        if (empresa.video_pres_url) setVideoUrl(empresa.video_pres_url);
        if (empresa.facebook_url) setFacebookUrl(empresa.facebook_url);
        if (empresa.tiktok_url) setTiktokUrl(empresa.tiktok_url);
        if (empresa.instagram_url) setInstagramUrl(empresa.instagram_url);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (empresaNombre) document.title = `${empresaNombre} / Catálogo`;
    if (logoUrl) {
      const favicon =
        document.querySelector("link[rel='icon']") ||
        document.createElement("link");
      favicon.rel = "icon";
      favicon.href = logoUrl;
      document.head.appendChild(favicon);
    }
  }, [empresaNombre, logoUrl]);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = products.filter((p) =>
    searchTerm.trim() !== ""
      ? p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
      : selectedCategory === "Todos"
      ? true
      : p.id_categoria === selectedCategory
  );

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

if (showSplash) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-white">
      {logoUrl && (
        <img src={logoUrl} alt="Logo" className="w-48 h-auto object-contain" />
      )}
    </div>
  );
}

  return (
<div className="w-full min-h-screen bg-white text-gray-900">

      <Sidebar showMenu={showMenu} darkMode={darkMode} />
      <Car
        showOrder={showOrder}
        setShowOrder={setShowOrder}
        darkMode={darkMode}
        cart={cart}
        setCart={setCart}
      />

      {/* Bottom navbar */}
      <nav className="lg:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 flex items-center justify-between w-[88%] h-16 z-30 rounded-3xl shadow-xl backdrop-blur-md border bg-white/95 border-blue-200">
        <button
          onClick={() => navigate("/home")}
          aria-label="Inicio"
          className={
            "flex items-center justify-center flex-1 h-full transition-all rounded-none " +
            (location.pathname === "/home"
              ? "bg-blue-800 text-white rounded-l-3xl"
              : "text-gray-700 hover:bg-blue-800 hover:text-white hover:rounded-l-3xl")
          }
        >
          <RiHome6Line className="text-2xl" />
        </button>

        <button
          onClick={() => navigate("/terminos")}
          aria-label="Terminos"
          className={
            "flex items-center justify-center flex-1 h-full transition-all rounded-none " +
            (location.pathname === "/terminos"
              ? "bg-blue-800 text-white"
              : "text-gray-700 hover:bg-blue-800 hover:text-white")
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
              ? "bg-blue-800 text-white"
              : "text-gray-700 hover:bg-blue-800 hover:text-white")
          }
        >
          <BsShieldCheck className="text-2xl" />
        </button>

        <button
          onClick={() => setShowOrder(true)}
          aria-label="Carrito"
          className={
            "relative flex items-center justify-center flex-1 h-full transition-all rounded-none " +
            (showOrder
              ? "bg-red-600 text-white rounded-r-3xl"
              : "text-gray-700 hover:bg-red-600 hover:text-white hover:rounded-r-3xl")
          }
        >
          <RiShoppingCart2Line className="text-2xl" />
          {cart.length > 0 && (
            <span className="absolute top-1 right-5 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cart.length}
            </span>
          )}
        </button>
      </nav>

      <main className="lg:pl-32 lg:pr-96 pb-20">
        <div className="md:p-8 p-4">
          {!showOrder && (
            <Header
              darkMode={darkMode}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onSearch={setSearchTerm}
              logoUrl={logoUrl}
            />
          )}

          {selectedCategory === "Todos" &&
            searchTerm.trim() === "" &&
            slides.length > 0 && (
              <div className="relative w-full mb-24 mt-4">
                <AnimatePresence mode="wait">
                  {slides[currentIndex].type === "image" ? (
                    <motion.img
                      key="banner"
                      src={slides[currentIndex].src}
                      alt="Banner"
                      className="w-full rounded-xl shadow-lg mx-auto object-cover h-48 sm:h-64 md:h-80 lg:h-[450px]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                    />
                  ) : (
                    <motion.iframe
                      key="video"
                      ref={videoRef}
                      className="rounded-xl shadow-lg w-full h-48 sm:h-64 md:h-80 lg:h-[450px]"
                      src={slides[currentIndex].src.replace("watch?v=", "embed/") + "?enablejsapi=1"}
                      title="Presentacion"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                </AnimatePresence>

                {slides.length > 1 && (
                  <>
                    <button
                      onClick={prevSlide}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-blue-800/40 hover:bg-blue-800/70 text-white p-2 sm:p-2.5 md:p-3 rounded-full transition"
                    >
                      <MdKeyboardArrowLeft className="text-[20px] sm:text-[24px] md:text-[28px]" />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-800/40 hover:bg-blue-800/70 text-white p-2 sm:p-2.5 md:p-3 rounded-full transition"
                    >
                      <MdKeyboardArrowRight className="text-[20px] sm:text-[24px] md:text-[28px]" />
                    </button>
                  </>
                )}

                {/* Info bar below banner */}
                <div
                  className="absolute left-0 right-0 mx-auto rounded-2xl shadow-lg flex flex-col items-center justify-center md:flex-col lg:flex-row px-6 md:px-10 gap-3 md:gap-0"
                  style={{
                    background: "linear-gradient(90deg, #1e3a8a, #1e40af)",
                    bottom: "-50px",
                    height: "100px",
                    width: "95%",
                  }}
                >
                  <div className="hidden lg:flex items-center justify-center gap-10 w-full lg:w-1/2">
                    {facebookUrl && (
                      <a href={facebookUrl} target="_blank" rel="noopener noreferrer"
                        className="bg-white text-blue-800 p-4 rounded-full text-2xl hover:scale-110 transition-transform">
                        <FaFacebookF />
                      </a>
                    )}
                    {tiktokUrl && (
                      <a href={tiktokUrl} target="_blank" rel="noopener noreferrer"
                        className="bg-white text-gray-900 p-4 rounded-full text-2xl hover:scale-110 transition-transform">
                        <FaTiktok />
                      </a>
                    )}
                    {instagramUrl && (
                      <a href={instagramUrl} target="_blank" rel="noopener noreferrer"
                        className="bg-red-600 text-white p-4 rounded-full text-2xl hover:scale-110 transition-transform">
                        <FaInstagram />
                      </a>
                    )}
                  </div>

                  <div className="flex flex-col w-full justify-center items-center lg:items-end">
                    <div className="flex items-center gap-2 font-bold justify-center text-red-400" style={{ fontSize: "20px" }}>
                      <RiTimeLine className="text-2xl md:text-3xl" />
                      <span>Hora de atención</span>
                    </div>
                    <span className="font-semibold text-center lg:text-right text-white" style={{ fontSize: "17px" }}>
                      {horario || "Lunes a Domingo: 10:00 a.m. - 11:00 p.m."}
                    </span>
                  </div>
                </div>
              </div>
            )}

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 bg-blue-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <Card
              darkMode={darkMode}
              products={filteredProducts}
              addToCart={addToCart}
              selectedCategory={selectedCategory}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;