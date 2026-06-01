import React, { useEffect, useState } from "react";
import Sidebar from "../../../../components/shared/AdminSidebar";
import HeaderAdmin from "../../../../components/shared/AdminHeader";
import ProductoTable from "../components/CategoryTable";
import NewProducto from "../components/NewCategory";

const CategoryPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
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
    document.title = `${empresaNombre} - Administrador/Categorias`;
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
        <main className="flex-grow p-4 md:p-8 overflow-y-auto relative">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Categorías</h1>
            <button
              onClick={() => { setEditingCategory(null); setIsModalOpen(true); }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition text-sm md:text-base"
            >
              + Crear Categoría
            </button>
          </div>
          <ProductoTable onEdit={(category) => { setEditingCategory(category); setIsModalOpen(true); }} />
          <NewProducto
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            initialData={editingCategory}
            onSubmit={editingCategory ? () => {} : () => {}}
          />
        </main>
      </div>
    </div>
  );
};

export default CategoryPage;