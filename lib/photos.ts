export const photos = {
  ramkund: {
    src: "/photos/ramkund.jpg",
    alt: "Ramkund at evening, Nashik",
    credit: "Ramkund Nashik.jpg · Anup Moray · CC BY-SA 4.0",
  },
  kumbhSnan: {
    src: "/photos/kumbh-snan.jpg",
    alt: "Kumbh snan on the Godavari ghat, Nashik",
    credit: "Kumbh at Godavari Nasik.jpg · Abhishek K Saxena · CC BY-SA 4.0",
  },
  godaGhat: {
    src: "/photos/goda-ghat.jpg",
    alt: "Goda Ghat at night, Nashik",
    credit: "Goda Ghat, Nashik.jpg · Prashant Kharote · CC BY-SA 4.0",
  },
  trimbak: {
    src: "/photos/trimbak.jpg",
    alt: "Trimbakeshwar temple and Brahmagiri",
    credit: "Trimbakeshwar Temple, Nashik.jpg · Wikimedia Commons",
  },
  kushavarta: {
    src: "/photos/kushavarta.jpg",
    alt: "Kushavarta kund, Trimbakeshwar",
    credit: "Kusavarta kund, Nashik.jpg · Wikimedia Commons",
  },
  kalaram: {
    src: "/photos/kalaram.jpg",
    alt: "Kalaram temple, Panchavati, Nashik",
    credit: "Kalaram Temple, Panchavati, Nashik.jpg · Wikimedia Commons",
  },
  snanGhat: {
    src: "/photos/snan-ghat.jpg",
    alt: "Crowd at the Godavari Kumbh snan",
    credit: "Kumbha snan at godavari.jpg · Mahi29 · CC BY-SA 4.0",
  },
  godavariSnan: {
    src: "/photos/godavari-snan.jpg",
    alt: "Pilgrims bathing in the Godavari",
    credit: "Godavari river snan,nashik.jpg · Mahi29 · CC BY-SA 4.0",
  },
  deepDaan: {
    src: "/photos/deep-daan.jpg",
    alt: "Deep daan in the Godavari",
    credit: "Lighting lamp in river godavari, nashik.JPG · Wikimedia Commons",
  },
  trimbakNight: {
    src: "/photos/trimbak-night.jpg",
    alt: "Trimbakeshwar temple at night",
    credit: "Trimbakeshwar Temple at Night · Wikimedia Commons",
  },
  gangajal200: {
    src: "/photos/gangajal-200ml.jpg",
    alt: "Sealed 200 ml Gangajal bottle",
    credit: "Illustrative product photo",
  },
  gangajal500: {
    src: "/photos/gangajal-500ml.jpg",
    alt: "500 ml Gangajal glass bottle and a diya",
    credit: "Illustrative product photo",
  },
  gangajal1l: {
    src: "/photos/gangajal-1l.jpg",
    alt: "1 litre Gangajal bottle and a copper kalash",
    credit: "Illustrative product photo",
  },
  gangajal5l: {
    src: "/photos/gangajal-5l.jpg",
    alt: "5 litre Gangajal copper kalash pack",
    credit: "Illustrative product photo",
  },
  gangajali: {
    src: "/photos/gangajali.jpg",
    alt: "Silver Gangajali vessel",
    credit: "City Palace Jaipur -- silver urn of Ganga Jal · Wikimedia Commons",
  },
  pujaKalash: {
    src: "/photos/puja-kalash.jpg",
    alt: "Kalash arranged for puja",
    credit: "A collection of Kalasam for Puja · Wikimedia Commons",
  },
  panditAarti: {
    src: "/photos/pandit-aarti.jpg",
    alt: "A pandit performing Ganga aarti",
    credit: "Priest performing Aarti.jpg · Wikimedia Commons",
  },
  panditRudra: {
    src: "/photos/pandit-rudra.jpg",
    alt: "Puja thali for Rudrabhishek",
    credit: "Pooja ki thaal rudrabhishek.jpg · Wikimedia Commons",
  },
  panditShiv: {
    src: "/photos/pandit-shiv.jpg",
    alt: "A pandit performing abhishek on a Shivling",
    credit: "Shivalinga Puja.JPG · Wikimedia Commons",
  },
  panditGhat: {
    src: "/photos/pandit-ghat.jpg",
    alt: "A pandit performing aarti on the ghat",
    credit: "Pandit doing shipra aarti.jpg · Wikimedia Commons",
  },
  panditConch: {
    src: "/photos/pandit-conch.jpg",
    alt: "A sadhu blowing a conch",
    credit: "Hindu priest blowing conch during punja.jpg · Wikimedia Commons",
  },
  kushavartaSnan: {
    src: "/photos/kushavarta-snan.jpg",
    alt: "Kumbh snan at Kushavarta kund, Trimbakeshwar",
    credit: "Sihasta kumbhamela kushavart.jpg · Wikimedia Commons",
  },
} as const;

export const heroSlides = [
  { ...photos.godaGhat, label: "Evening on the ghats" },
  { ...photos.kumbhSnan, label: "Holy dip at Ramkund" },
  { ...photos.snanGhat, label: "Kumbh snan" },
  { ...photos.ramkund, label: "Ramkund aarti" },
  { ...photos.trimbak, label: "Trimbakeshwar" },
  { ...photos.deepDaan, label: "Godavari deep daan" },
] as const;
