import React, { useEffect, useState } from "react";
import { RiCloseLine, RiShoppingCart2Line, RiWhatsappLine } from "react-icons/ri";
import { FaPlusCircle, FaMinusCircle } from "react-icons/fa";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const Car = ({ showOrder, setShowOrder, darkMode, cart, setCart }) => {
const bgCard = "bg-white";
const bgProduct = "bg-gray-100";
const textDefault = "text-gray-900";
const textGray = "text-gray-500";

  const [cupones, setCupones] = useState([]);
  const [couponCodes, setCouponCodes] = useState({});
  const [metodoPago, setMetodoPago] = useState("efectivo");
  const [tipoEntrega, setTipoEntrega] = useState("recojo");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [mesa, setMesa] = useState("");
  const [observacion, setObservacion] = useState("");
  const [telefonoEmpresa, setTelefonoEmpresa] = useState("");

  useEffect(() => {
    fetch("https://apigl.cartavirtual.shop/api/cupon")
      .then((res) => res.json())
      .then((data) => setCupones(data))
      .catch((err) => console.error("Error al obtener cupones:", err));
  }, []);

  useEffect(() => {
    const fetchTelefono = async () => {
      try {
        const res = await fetch("https://apigl.cartavirtual.shop/api/empresa");
        const data = await res.json();
        if (data && data.telefono) setTelefonoEmpresa(String(data.telefono));
      } catch (err) {
        console.error("Error al obtener teléfono de empresa:", err);
      }
    };
    fetchTelefono();
  }, []);

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id_producto === id ? { ...p, cantidad: p.cantidad + 1 } : p
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id_producto === id && p.cantidad > 1
          ? { ...p, cantidad: p.cantidad - 1 }
          : p
      )
    );
  };

  const removeProduct = (id) => {
    setCart((prev) => prev.filter((p) => p.id_producto !== id));
  };

  const showToast = (icon, message) => {
    Swal.fire({
      toast: true,
      position: "top-end",
      icon,
      title: message,
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });
  };

  const applyCoupon = (codigo, product) => {
    const cupon = cupones.find((c) => c.codigo === codigo && c.estado);

    if (!cupon) {
      showToast("error", "Cupón inválido o inactivo");
      return;
    }

    const hoy = new Date();
    const inicio = new Date(cupon.fecha_inicio);
    const fin = new Date(cupon.fecha_fin);

    if (hoy < inicio || hoy > fin) {
      showToast("error", "Cupón expirado o aún no disponible");
      return;
    }

    if (cupon.id_producto && cupon.id_producto !== product.id_producto) {
      showToast("error", "Cupón no aplica a este producto");
      return;
    }

    if (cupon.id_categoria && cupon.id_categoria !== product.id_categoria) {
      showToast("error", "Cupón no aplica a esta categoría");
      return;
    }

    let descuento = 0;
    if (cupon.tipo === "porcentaje") {
      descuento = (product.precio * cupon.valor) / 100;
    } else if (cupon.tipo === "monto") {
      descuento = parseFloat(cupon.valor);
    }

    setCart((prev) =>
      prev.map((p) =>
        p.id_producto === product.id_producto
          ? { ...p, cupon, descuento }
          : p
      )
    );

    showToast("success", `Cupón aplicado: ${codigo}`);
  };

  const subtotal = cart
    .reduce((acc, p) => acc + (p.precio * p.cantidad - (p.descuento || 0)), 0)
    .toFixed(2);

  const normalizePhone = (raw) => {
    if (!raw) return "";
    const digits = String(raw).replace(/\D/g, "");
    if (!digits) return "";
    return digits.startsWith("51") ? digits : `51${digits}`;
  };

  const enviarPedido = async () => {
  if (!nombre || !telefono) {
    showToast("error", "Por favor complete nombre y teléfono.");
    return;
  }

  let mensaje = `*Nuevo Pedido*%0A%0A`;
  mensaje += `Nombre: ${nombre}%0A Teléfono: ${telefono}%0A`;
  mensaje += `Método de pago: ${metodoPago}%0A`;
  mensaje += `Entrega: ${tipoEntrega}%0A`;

  if (tipoEntrega === "delivery") {
    mensaje += `Dirección: ${direccion}%0A`;
  } else {
    mensaje += `Mesa: ${mesa}%0A`;
  }

  if (observacion) mensaje += `Observación: ${observacion}%0A`;

  mensaje += `%0A--- Productos --- %0A`;
  cart.forEach((p) => {
    mensaje += `• ${p.nombre} x${p.cantidad} - S/.${(
      p.precio * p.cantidad - (p.descuento || 0)
    ).toFixed(2)}%0A`;
    if (p.cupon) mensaje += `   Cupón: ${p.cupon.codigo}%0A`;
  });

  mensaje += `%0ATotal: S/. ${subtotal}`;

  try {
    const res = await fetch("https://apigl.cartavirtual.shop/api/empresa");
    const data = await res.json();

    let telefonoEmpresa = data?.telefono ? String(data.telefono) : "";

    telefonoEmpresa = telefonoEmpresa.replace(/\D/g, "");
    if (!telefonoEmpresa.startsWith("51")) {
      telefonoEmpresa = `51${telefonoEmpresa}`;
    }

    if (!telefonoEmpresa) {
      showToast("error", "No se encontró el número de contacto de la empresa.");
      return;
    }

    const url = `https://wa.me/${telefonoEmpresa}?text=${mensaje}`;
    window.open(url, "_blank");
  } catch (error) {
    console.error("Error al obtener teléfono de empresa:", error);
    showToast("error", "Error al contactar con la empresa.");
  }
};

  return (
 <div
  className={`lg:col-span-2 fixed top-0 ${bgCard} w-full lg:w-96 lg:right-4 h-full transition-all z-50 lg:rounded-2xl lg:top-4 lg:h-[calc(100vh-2rem)] ${
    showOrder ? "right-0" : "-right-full"
  }`}
  style={{ boxShadow: "-4px 0 24px rgba(0,0,0,0.08)", borderLeft: "1px solid #e5e7eb" }}
>
      <div
        className={`relative pt-16 lg:pt-8 p-6 h-full flex flex-col overflow-y-auto ${textDefault}`}
      >
        <RiCloseLine
          onClick={() => setShowOrder(false)}
          className={`lg:hidden absolute left-4 top-4 p-3 box-content rounded-full text-xl text-gray-600 hover:bg-gray-100 cursor-pointer`}
        />
        <h1 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <RiShoppingCart2Line size={26} className="text-red-600" />
          Mi Carrito
        </h1>

        {/* Productos */}
        <div className="flex-1 pr-2 mb-6">
          {cart.map((product) => (
            <div
              key={product.id_producto}
              className={`${bgProduct} p-4 rounded-xl flex flex-col gap-3 mb-3 border border-gray-200`}
            >
              <div className="flex gap-4">
                <img
                  src={`https://apigl.cartavirtual.shop/${product.imagen_url}`}
                  className="w-28 h-24 object-cover rounded-lg border border-gray-200"
                  alt={product.nombre}
                />
                <div className="flex flex-col justify-between">
                  <h5 className="text-base font-semibold text-gray-800">{product.nombre}</h5>
                  <p className="font-bold text-red-600">S/. {product.precio}</p>
                  {product.descuento ? (
                    <p className="text-green-600 text-sm">
                      Descuento: -S/. {product.descuento.toFixed(2)}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button onClick={() => increaseQty(product.id_producto)} className="text-gray-500 hover:text-red-600 transition">
                  <FaPlusCircle size={22} />
                </button>
                <span className="px-3 py-1 bg-red-600 text-white rounded-lg text-lg font-semibold">
                  {product.cantidad}
                </span>
                <button onClick={() => decreaseQty(product.id_producto)} className="text-gray-500 hover:text-red-600 transition">
                  <FaMinusCircle size={22} />
                </button>
                <button
                  onClick={() => removeProduct(product.id_producto)}
                  className="bg-red-600 text-white py-1 px-4 rounded-full ml-4 font-semibold hover:bg-red-700"
                >
                  Eliminar
                </button>
              </div>

              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  placeholder="Cupón"
                  value={couponCodes[product.id_producto] || ""}
                  onChange={(e) =>
                    setCouponCodes((prev) => ({
                      ...prev,
                      [product.id_producto]: e.target.value,
                    }))
                  }
                  className="flex-1 border border-gray-300 rounded-lg px-2 py-1 text-sm bg-white text-gray-700 focus:outline-none focus:border-red-400"
                />
                <button
                  onClick={() =>
                    applyCoupon(couponCodes[product.id_producto], product)
                  }
                  className="bg-[#111111] hover:bg-black text-white px-3 py-1 rounded-lg text-sm"
                >
                  Aplicar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Métodos de pago y entrega */}
        <div className={`${bgProduct} p-4 rounded-lg mb-4 border border-gray-200`}>
          <h2 className="font-semibold mb-2 text-gray-800">Método de pago</h2>
          <div className="flex flex-wrap gap-3 mb-3">
            {[
              { id: "efectivo", img: "/metodos/efectivo.png" },
              { id: "yape", img: "/metodos/yape.webp" },
              { id: "plin", img: "/metodos/plin.png" },
              { id: "tarjeta", img: "/metodos/tarjeta.png" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMetodoPago(m.id)}
                className={`p-2 rounded-lg transition-transform transform hover:scale-110 border-2 ${
                  metodoPago === m.id
                    ? "bg-white border-red-600 scale-110"
                    : "bg-gray-50 border-transparent hover:border-gray-300"
                }`}
              >
                <img src={m.img} alt={m.id} className="w-10 h-10 object-contain" />
              </button>
            ))}
          </div>

          <h2 className="font-semibold mb-2 text-gray-800">Tipo de entrega</h2>
          <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 mb-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <img
                src={tipoEntrega === "recojo" ? "/tienda.png" : "/delivery.png"}
                alt="icono entrega"
                className="w-9 h-9 object-contain bg-gray-100 rounded-full p-0.5 border border-gray-200"
              />
              <span className="font-medium text-gray-700 text-sm">
                {tipoEntrega === "recojo"
                  ? "Recoger en tienda"
                  : "Enviar a domicilio"}
              </span>
            </div>

            <div
              onClick={() =>
                setTipoEntrega((prev) =>
                  prev === "recojo" ? "delivery" : "recojo"
                )
              }
              className={`relative w-12 h-6 flex items-center rounded-full cursor-pointer transition-all ${
                tipoEntrega === "delivery" ? "bg-orange-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                  tipoEntrega === "delivery" ? "translate-x-6" : "translate-x-1"
                }`}
              ></div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:border-red-400"
            />
            <input
              type="text"
              placeholder="Teléfono"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:border-red-400"
            />

            {tipoEntrega === "delivery" ? (
              <input
                type="text"
                placeholder="Dirección"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:border-red-400"
              />
            ) : (
              <input
                type="text"
                placeholder="Número de mesa"
                value={mesa}
                onChange={(e) => setMesa(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:border-red-400"
              />
            )}

            <textarea
              placeholder="Observación"
              value={observacion}
              onChange={(e) => setObservacion(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:border-red-400"
            />
          </div>
        </div>

        {/* Resumen */}
        <div className={`${bgProduct} p-4 rounded-lg border border-gray-200`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`${textGray}`}>Descuento total</span>
            <span className="text-green-600 font-medium">
              -S/. {cart.reduce((acc, p) => acc + (p.descuento || 0), 0).toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className={`${textGray}`}>Subtotal</span>
            <span className="font-bold text-gray-900">S/. {subtotal}</span>
          </div>
          <button
            onClick={enviarPedido}
            className="bg-red-600 hover:bg-red-700 w-full py-2 px-4 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2"
          >
            <RiWhatsappLine size={20} />
            ENVIAR PEDIDO
          </button>
        </div>
      </div>
    </div>
  );
};

export default Car;