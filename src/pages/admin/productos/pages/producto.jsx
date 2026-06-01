import React, { useEffect, useState } from "react";
import Sidebar from "../../../../components/shared/AdminSidebar";
import HeaderAdmin from "../../../../components/shared/AdminHeader";
import ProductoTable from "../components/ProductoTable";
import NewProducto from "../components/NewProducto";
import { useParams } from "react-router-dom";

const ProductoPage = () => {
  const { id_categoria } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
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
    document.title = `${empresaNombre} - Administrador/Productos`;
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
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Productos</h1>
            <button
              onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition text-sm md:text-base"
            >
              + Crear Producto
            </button>
          </div>
          <ProductoTable onEdit={(product) => { setEditingProduct(product); setIsModalOpen(true); }} />
          <NewProducto
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            categoryId={id_categoria}
            initialData={editingProduct}
            onSubmit={() => {}}
          />
        </main>
      </div>
    </div>
  );
};

export default ProductoPage;