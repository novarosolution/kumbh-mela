import type { CatalogItem } from "./catalog";
import { photos } from "./photos";

export function categoryPath(category: CatalogItem["category"]) {
  if (category === "gangajal") return "/gangajal";
  if (category === "kit") return "/kumbh-kit";
  if (category === "guide") return "/yatra-guide-booking";
  return "/pandit-booking";
}

export function categoryLabel(category: CatalogItem["category"]) {
  if (category === "gangajal") return "Gangajal";
  if (category === "kit") return "Kumbh kit";
  if (category === "guide") return "Yatra guide booking";
  return "Pandit booking";
}

export function productPath(item: CatalogItem) {
  return `${categoryPath(item.category)}/${item.slug}`;
}

const productPhotos: Record<string, { src: string; alt: string }> = {
  "gangajal-200ml": photos.gangajal200,
  "gangajal-500ml": photos.gangajal500,
  "gangajal-1-litre": photos.gangajal1l,
  "gangajal-5-litre": photos.gangajal5l,
  "kumbh-snan-kit": photos.pujaKalash,
  "kumbh-survival-kit": photos.snanGhat,
  "parivar-kumbh-kit": photos.kumbhSnan,
  "puja-samagri-kit": photos.panditRudra,
  "godavari-snan-sankalp": photos.panditGhat,
  "ramkund-puja": photos.panditAarti,
  "pind-daan-tarpan": photos.deepDaan,
  "trimbakeshwar-rudrabhishek": photos.panditShiv,
  "door-se-sankalp-snan": photos.panditConch,
  "kaal-sarp-narayan-nagbali": photos.trimbak,
  "nashik-ghat-guide-aadha-din": photos.godaGhat,
  "ramkund-snan-guide": photos.kumbhSnan,
  "trimbakeshwar-darshan-guide": photos.trimbak,
  "nashik-trimbakeshwar-poora-din": photos.kushavartaSnan,
  "parivar-bujurg-guide": photos.ramkund,
  "amrit-snan-guide": photos.snanGhat,
};

export function productPhoto(item: CatalogItem) {
  return productPhotos[item.slug] ?? photos.ramkund;
}

export function productImage(item: CatalogItem) {
  return productPhoto(item).src;
}

export function isProductShot(item: CatalogItem) {
  return item.category === "gangajal";
}
