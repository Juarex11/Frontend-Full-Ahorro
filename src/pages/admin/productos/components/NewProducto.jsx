import React from "react";
import ProductoForm from "./ProductoForm";

const NewProducto = ({ isOpen, onClose, onSubmit, initialData, categoryId }) => {
  if (!isOpen) return null;

  const isEditMode = !!initialData;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative ml-auto w-full max-w-sm h-full bg-white shadow-2xl p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {isEditMode ? "Editar Producto" : "Nuevo Producto"}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-lg">✕</button>
        </div>
        <ProductoForm
          initialData={initialData}
          categoryId={categoryId}
          onCancel={onClose}
          onSuccess={(data) => {
            if (onSubmit) onSubmit(data);
            onClose();
          }}
        />
      </div>
    </div>
  );
};

export default NewProducto;