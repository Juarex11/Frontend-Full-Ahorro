import React, { useEffect, useState } from "react";
import SidebarAdmin from "../../../../components/shared/AdminSidebar";
import HeaderAdmin from "../../../../components/shared/AdminHeader";
import StatCard from "../components/statCard";
import ChartCard from "../components/card";

const Dashboard = () => {
  const [empresaNombre, setEmpresaNombre] = useState("Bembos");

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
    document.title = `${empresaNombre} - Administrador/Dashboard`;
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
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />

      <div className="flex-grow flex flex-col lg:ml-64">
        <HeaderAdmin />
        <main className="p-4 md:p-8 overflow-y-auto bg-gray-100">
          <StatCard />
          <ChartCard />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;