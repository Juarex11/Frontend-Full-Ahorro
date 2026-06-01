import React, { useEffect, useState } from "react";
import Sidebar from "../../../../components/shared/AdminSidebar";
import HeaderAdmin from "../../../../components/shared/AdminHeader";
import TerminosComponent from "../components/TerminosComponents";

const TerminosAdmin = () => {
  const [empresaNombre, setEmpresaNombre] = useState("Mi Empresa");

  useEffect(() => {
    const fetchEmpresa = async () => {
      try {
        const res = await fetch("https://apigl.cartavirtual.shop/api/empresa");
        const data = await res.json();
        if (data && data.nombre) setEmpresaNombre(data.nombre);
      } catch (error) {
        console.error(error);
      }
    };
    fetchEmpresa();
  }, []);

  useEffect(() => {
    document.title = `${empresaNombre} - Administrador/Terminos y Condiciones`;
  }, [empresaNombre]);

  useEffect(() => {
    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = "/menu.png";
  }, []);

  return (
  <div className="min-h-screen bg-gray-100">
    <Sidebar />
    <div className="flex flex-col lg:ml-64 min-h-screen">
      <HeaderAdmin />
      <main className="flex-grow p-4 md:p-8 overflow-y-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Gestión de Términos y Condiciones
        </h1>
        <TerminosComponent />
      </main>
    </div>
  </div>
);
};

export default TerminosAdmin;