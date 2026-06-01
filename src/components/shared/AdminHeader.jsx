import { useState, useEffect } from "react";
import {
  RiSearchLine, RiUser3Line, RiLogoutBoxRLine, RiEdit2Line,
  RiArrowDownSLine, RiArrowUpSLine, RiCloseLine, RiMailSendLine,
  RiCheckLine, RiMailLine, RiKey2Line, RiEyeLine, RiEyeOffLine,
} from "react-icons/ri";
import Swal from "sweetalert2";

const HeaderAdmin = () => {
  const [adminName, setAdminName] = useState("Administrador");
  const [adminEmail, setAdminEmail] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [companyPhone, setCompanyPhone] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [enteredCode, setEnteredCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isCodeVerified, setIsCodeVerified] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const menuItems = [
    { name: "dashboard", path: "/admin/dashboard" },
    { name: "perfil", path: "/admin/profile" },
    { name: "cupon", path: "/admin/cupon" },
    { name: "categorias", path: "/admin/categorias" },
    { name: "terminos", path: "/admin/terminos" },
    { name: "politicas", path: "/admin/politicas" },
  ];

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await fetch("https://apigl.cartavirtual.shop/api/administrador");
        const data = await res.json();
        if (data && data.nombre) {
          setAdminName(data.nombre);
          setAdminEmail(data.email);
        }
      } catch (err) {
        console.error(err);
      }
    };
    const fetchEmpresa = async () => {
      try {
        const res = await fetch("https://apigl.cartavirtual.shop/api/empresa");
        const data = await res.json();
        if (data && data.telefono) {
          setCompanyPhone(String(data.telefono).replace(/[^0-9+]/g, ""));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchAdmin();
    fetchEmpresa();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".admin-menu")) setMenuOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/login";
  };

  const handleUpdate = () => {
    setMenuOpen(false);
    setShowModal(true);
    setVerificationCode("");
    setEnteredCode("");
    setNewPassword("");
    setConfirmPass("");
    setIsCodeSent(false);
    setIsCodeVerified(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim().toLowerCase();
   const found = menuItems.find((item) => item.name.toLowerCase().includes(term));

    if (found) {
      window.location.href = found.path;
    } else {
      Swal.fire({ toast: true, position: "top-end", icon: "error", title: "No se encontró la sección", showConfirmButton: false, timer: 2000 });
    }
  };

  const sendCodeByWhatsApp = () => {
    if (!companyPhone) return Swal.fire({ toast: true, position: "top-end", icon: "error", title: "No se encontró número de WhatsApp", showConfirmButton: false, timer: 2500 });
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setVerificationCode(code);
    const waLink = `https://wa.me/${companyPhone.replace(/^\+/, "")}?text=${encodeURIComponent(`Tu código de verificación es: ${code}`)}`;
    window.open(waLink, "_blank");
    setIsCodeSent(true);
    Swal.fire({ toast: true, position: "top-end", icon: "success", title: `Código enviado a ${companyPhone}`, showConfirmButton: false, timer: 2500 });
  };

  const verifyCode = () => {
    if (enteredCode.trim() === verificationCode.trim()) {
      setIsCodeVerified(true);
      Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Código verificado", showConfirmButton: false, timer: 2000 });
    } else {
      Swal.fire({ toast: true, position: "top-end", icon: "error", title: "Código incorrecto", showConfirmButton: false, timer: 2000 });
    }
  };

  const handleSave = async () => {
    if (!isCodeVerified) return Swal.fire({ toast: true, position: "top-end", icon: "error", title: "Verifica el código primero", showConfirmButton: false, timer: 2000 });
    if (newPassword && newPassword !== confirmPass) return Swal.fire({ toast: true, position: "top-end", icon: "error", title: "Las contraseñas no coinciden", showConfirmButton: false, timer: 2000 });
    const body = {};
    if (adminEmail) body.email = adminEmail;
    if (newPassword) body.contrasena = newPassword;
    setLoading(true);
    try {
      const res = await fetch("https://apigl.cartavirtual.shop/api/administrador/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Datos actualizados", showConfirmButton: false, timer: 2000 });
      setShowModal(false);
    } catch {
      Swal.fire({ toast: true, position: "top-end", icon: "error", title: "No se pudo actualizar", showConfirmButton: false, timer: 2500 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="flex items-center justify-between bg-white px-4 md:px-8 py-4 border-b border-gray-200 relative pl-16 lg:pl-8 sticky top-0 z-30">
        {/* Búsqueda desktop */}
        <form onSubmit={handleSearch} className="relative hidden md:block w-1/3">
          <RiSearchLine className="absolute left-3 top-3 text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Buscar sección..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ec7c6a] outline-none"
          />
        </form>

        {/* Búsqueda móvil */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={() => setShowSearch(!showSearch)} className="text-gray-600">
            <RiSearchLine className="text-2xl" />
          </button>
          {showSearch && (
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-[#ec7c6a] outline-none w-40"
                autoFocus
              />
            </form>
          )}
        </div>

        {/* Menú usuario */}
        <div
          className="flex items-center gap-2 cursor-pointer px-3 py-1 admin-menu select-none ml-auto"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <RiUser3Line className="text-2xl text-gray-700" />
          <span className="hidden sm:block text-gray-700 font-medium">{adminName}</span>
          {menuOpen ? <RiArrowUpSLine className="text-xl text-gray-500" /> : <RiArrowDownSLine className="text-xl text-gray-500" />}

          {menuOpen && (
            <div className="absolute right-4 top-16 bg-white border border-gray-200 rounded-lg shadow-lg w-56 z-50">
              <button onClick={handleUpdate} className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-gray-50">
                <RiEdit2Line /> Actualizar datos
              </button>
              <hr className="border-gray-200" />
              <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-gray-50">
                <RiLogoutBoxRLine /> Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-end z-50">
          <div className="bg-white w-full max-w-sm h-full shadow-2xl p-6 relative flex flex-col">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
              <RiCloseLine className="text-2xl" />
            </button>

            <h2 className="text-xl font-semibold mb-4 text-gray-800">Actualizar datos</h2>

            <div className="flex-1 overflow-y-auto pb-20">
              <div className="mb-3 text-sm text-gray-700">
                <span className="font-medium">Código se enviará por WhatsApp a:</span>{" "}
                {companyPhone ? <span>{companyPhone}</span> : <span className="text-red-500">No disponible</span>}
              </div>

              <div className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={enteredCode}
                    onChange={(e) => setEnteredCode(e.target.value)}
                    disabled={!isCodeSent}
                    placeholder={isCodeSent ? "Ingresa el código" : "Primero envía el código"}
                    className={`w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#25D366] outline-none ${!isCodeSent ? "bg-gray-100 cursor-not-allowed" : ""}`}
                  />
                  <button onClick={sendCodeByWhatsApp} disabled={!companyPhone || loading} className="bg-[#25D366] text-white px-3 rounded-lg hover:brightness-90 transition flex items-center gap-1">
                    <RiMailSendLine />
                  </button>
                </div>
                {isCodeSent && (
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-green-600 text-sm"><RiCheckLine /> Código enviado</div>
                    <button onClick={verifyCode} className="flex items-center gap-1 text-sm bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600">
                      <RiCheckLine /> Verificar
                    </button>
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="block text-gray-700 mb-1 text-sm">Nuevo correo</label>
                <div className="relative">
                  <RiMailLine className="absolute left-3 top-3 text-gray-400" />
                  <input type="email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} disabled={!isCodeVerified}
                    className={`w-full border border-gray-300 rounded-lg px-10 py-2 focus:ring-2 focus:ring-[#ec7c6a] outline-none ${!isCodeVerified ? "bg-gray-100 cursor-not-allowed" : ""}`}
                    placeholder="Nuevo correo" />
                </div>
              </div>

              <div className="mb-3">
                <label className="block text-gray-700 mb-1 text-sm">Nueva contraseña</label>
                <div className="relative">
                  <RiKey2Line className="absolute left-3 top-3 text-gray-400" />
                  <input type={showPass ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} disabled={!isCodeVerified}
                    className={`w-full border border-gray-300 rounded-lg px-10 py-2 focus:ring-2 focus:ring-[#ec7c6a] outline-none ${!isCodeVerified ? "bg-gray-100 cursor-not-allowed" : ""}`}
                    placeholder="Nueva contraseña" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-gray-500">
                    {showPass ? <RiEyeOffLine /> : <RiEyeLine />}
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-gray-700 mb-1 text-sm">Confirmar contraseña</label>
                <div className="relative">
                  <RiKey2Line className="absolute left-3 top-3 text-gray-400" />
                  <input type={showConfirm ? "text" : "password"} value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} disabled={!isCodeVerified}
                    className={`w-full border border-gray-300 rounded-lg px-10 py-2 focus:ring-2 focus:ring-[#ec7c6a] outline-none ${!isCodeVerified ? "bg-gray-100 cursor-not-allowed" : ""}`}
                    placeholder="Repetir contraseña" />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-2.5 text-gray-500">
                    {showConfirm ? <RiEyeOffLine /> : <RiEyeLine />}
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t border-gray-200">
              <button onClick={handleSave} disabled={!isCodeVerified || loading}
                className={`w-full py-2 rounded-lg text-white ${isCodeVerified ? "bg-[#65001e] hover:bg-[#7a0025]" : "bg-[#65001e] opacity-50 cursor-not-allowed"}`}>
                {loading ? "Guardando..." : "Guardar cambios"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HeaderAdmin;