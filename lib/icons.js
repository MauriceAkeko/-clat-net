import {
  FaHouse, FaBuilding, FaWindowMaximize, FaCouch, FaTruckFast, FaSprayCan,
  FaWind, FaDroplet, FaBroom, FaSoap, FaLeaf, FaShieldHalved, FaClock,
} from "react-icons/fa6";

// Ajoutez une icône ici, puis utilisez sa clé dans les fichiers /data
export const ICONS = {
  house: FaHouse, building: FaBuilding, window: FaWindowMaximize, couch: FaCouch,
  truck: FaTruckFast, spray: FaSprayCan, wind: FaWind, droplet: FaDroplet,
  broom: FaBroom, soap: FaSoap, leaf: FaLeaf, shield: FaShieldHalved, clock: FaClock,
};

export function Icon({ name, ...props }) {
  const Cmp = Object.prototype.hasOwnProperty.call(ICONS, name) ? ICONS[name] : null;
  if (!Cmp) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`Icône inconnue : "${name}". Clés disponibles : ${Object.keys(ICONS).join(", ")}`);
    }
    return null;
  }
  return <Cmp aria-hidden="true" {...props} />;
}