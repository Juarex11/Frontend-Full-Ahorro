import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import swal from "sweetalert";

const markerIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/red-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const LocationMarker = ({ position, setPosition, setAddress, setSearch }) => {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    },
  });

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.lat}&lon=${position.lng}&addressdetails=1`
        );
        const data = await res.json();
        const display = data.display_name || "Ubicación desconocida";
        setAddress(display);
        setSearch(display);
      } catch {
        setAddress("No se pudo obtener la dirección");
        setSearch("");
      }
    };
    fetchAddress();
  }, [position, setAddress, setSearch]);

  return (
    <Marker
      position={position}
      draggable={true}
      eventHandlers={{
        dragend: (e) => setPosition(e.target.getLatLng()),
      }}
      icon={markerIcon}
    />
  );
};

const ProfileForm = () => {
  const [formData, setFormData] = useState({
    nombre: "", telefono: "", horario: "",
    facebook: "", instagram: "", tiktok: "", youtube: "",
  });
  const [position, setPosition] = useState({ lat: -12.0464, lng: -77.0428 });
  const [address, setAddress] = useState("");
  const [search, setSearch] = useState("");
  const [videoEnabled, setVideoEnabled] = useState(false);
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .leaflet-container { width: 100% !important; max-width: 100% !important; }
      .leaflet-pane, .leaflet-top, .leaflet-bottom { z-index: 1 !important; }
    `;
    document.head.appendChild(style);
  }, []);
  useEffect(() => {
    const fetchEmpresa = async () => {
      try {
        const res = await fetch("https://apigl.cartavirtual.shop/api/empresa");
        const data = await res.json();
        setFormData({
          nombre: data.nombre || "",
          telefono: data.telefono || "",
          horario: data.horario || "",
          facebook: data.facebook_url || "",
          instagram: data.instagram_url || "",
          tiktok: data.tiktok_url || "",
          youtube: data.video_pres_url || "",
        });
        setVideoEnabled(!!data.video_pres_url);

        if (data.ubicacion) {
          const geo = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(data.ubicacion)}`
          );
          const geoData = await geo.json();
          if (geoData.length > 0) {
            setPosition({ lat: parseFloat(geoData[0].lat), lng: parseFloat(geoData[0].lon) });
            setAddress(geoData[0].display_name);
            setSearch(geoData[0].display_name);
          } else {
            setAddress(data.ubicacion);
            setSearch(data.ubicacion);
          }
        }
      } catch (err) {
        swal("Error", "No se pudieron cargar los datos", "error");
      }
    };
    fetchEmpresa();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(search)}`
      );
      const data = await res.json();
      if (data.length > 0) {
        setPosition({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) });
        setAddress(data[0].display_name);
        setSearch(data[0].display_name);
      } else {
        swal("No se encontró la dirección");
      }
    } catch {
      swal("Error al buscar dirección");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        nombre: formData.nombre,
        telefono: formData.telefono,
        horario: formData.horario,
        facebook_url: formData.facebook,
        instagram_url: formData.instagram,
        tiktok_url: formData.tiktok,
        video_pres_url: videoEnabled ? formData.youtube : "",
        ubicacion: address,
        lat: position.lat,
        lng: position.lng,
      };
      const res = await fetch("https://apigl.cartavirtual.shop/api/empresa/1", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json()).message || "Error");
      swal("Éxito", "Datos actualizados correctamente", "success");
    } catch (err) {
      swal("Error", err.message, "error");
    }
  };

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return "";
    const match = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/);
    return match && match[2] ? `https://www.youtube.com/embed/${match[2]}` : "";
  };

  return (
    <div className="bg-white p-4 md:p-6 rounded-xl shadow-md flex flex-col gap-6">

      {/* Formulario + Mapa */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* Formulario */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <div>
            <label className="block text-gray-700 font-semibold">Nombre</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mt-1" />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Teléfono</label>
            <input type="text" name="telefono" value={formData.telefono} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mt-1" />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Horario de atención</label>
            <input type="text" name="horario" value={formData.horario} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mt-1" />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Dirección actual</label>
            <textarea readOnly value={address}
              className="w-full border px-3 py-2 rounded-lg mt-1 bg-gray-100 h-20 resize-none text-sm" />
          </div>
        </div>
{/* Mapa */}
<div className="w-full lg:flex-1 flex flex-col gap-2 min-w-0">
  <form onSubmit={handleSearch} className="flex w-full mb-3 items-center gap-2">
    <label className="text-gray-700 font-semibold whitespace-nowrap">Buscar:</label>
    <input type="text" placeholder="Ingrese dirección..." value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 min-w-0 w-0" />
    <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 whitespace-nowrap">
      Buscar
    </button>
  </form>
  <div className="rounded-lg overflow-hidden shadow-md border" style={{ height: "250px", width: "100%" }}>
    <MapContainer center={position} zoom={13} scrollWheelZoom style={{ height: "100%", width: "100%" }}>
      <TileLayer
        attribution='&copy; Google Maps'
        url="https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}"
      />
      <LocationMarker position={position} setPosition={setPosition}
        setAddress={setAddress} setSearch={setSearch} />
    </MapContainer>
  </div>
</div>
      </div>

      {/* Redes sociales */}
      <div>
        <h2 className="font-semibold text-gray-700 mb-2">Redes Sociales</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 border rounded-lg px-3 py-2">
            <FaFacebookF className="text-blue-600 shrink-0" />
            <input type="text" placeholder="Facebook" name="facebook" value={formData.facebook}
              onChange={handleChange} className="flex-1 border-none outline-none min-w-0" />
          </div>
          <div className="flex-1 flex items-center gap-2 border rounded-lg px-3 py-2">
            <FaTiktok className="text-black shrink-0" />
            <input type="text" placeholder="TikTok" name="tiktok" value={formData.tiktok}
              onChange={handleChange} className="flex-1 border-none outline-none min-w-0" />
          </div>
          <div className="flex-1 flex items-center gap-2 border rounded-lg px-3 py-2">
            <FaInstagram className="text-pink-500 shrink-0" />
            <input type="text" placeholder="Instagram" name="instagram" value={formData.instagram}
              onChange={handleChange} className="flex-1 border-none outline-none min-w-0" />
          </div>
        </div>
      </div>

      {/* Video YouTube */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h2 className="font-semibold text-gray-700">Video de YouTube</h2>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={videoEnabled} onChange={() => setVideoEnabled(!videoEnabled)} className="sr-only peer" />
            <div className="w-11 h-6 bg-black rounded-full peer transition-colors duration-300 peer-checked:bg-green-500"></div>
            <div className="absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-5"></div>
          </label>
        </div>
        {videoEnabled && (
          <>
            <input type="text" placeholder="Ingrese link de YouTube" name="youtube"
              value={formData.youtube} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mb-2" />
            {getYouTubeEmbedUrl(formData.youtube) && (
              <div className="w-full h-48 md:h-72 lg:h-[480px]">
                <iframe className="w-full h-full rounded-lg"
                  src={getYouTubeEmbedUrl(formData.youtube)} title="YouTube video"
                  frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen />
              </div>
            )}
          </>
        )}
      </div>

      {/* Guardar */}
      <div className="flex justify-center">
        <button onClick={handleSubmit}
          className="w-full sm:w-auto bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 transition">
          Guardar
        </button>
      </div>
    </div>
  );
};

export default ProfileForm;