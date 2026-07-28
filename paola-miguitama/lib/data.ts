import {
  Sofa,
  UtensilsCrossed,
  BedDouble,
  Sparkles,
  UserRound,
  Truck,
  Globe2,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Paola Miguitama",
  tagline: "Asesoría en Muebles y Decoración",
  description:
    "Asesoría personalizada en muebles y decoración en Ecuador. Diseñamos espacios funcionales, elegantes y hechos a tu medida.",
  url: "https://paolamiguitama.com",
  phoneDisplay: "+593 98 550 1617",
  whatsapp: "593985501617",
  email: "hola@paolamiguitama.com",
  location: "Cuenca, Azuay, Ecuador",
  instagram: "https://instagram.com/paolamiguitama.interiores",
  facebook: "https://facebook.com/paolamiguitama.interiores",
};

export const whatsappMessage = encodeURIComponent(
  "Hola Paola, me gustaría agendar una asesoría de muebles y decoración."
);

export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${whatsappMessage}`;

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: Sofa,
    title: "Salas",
    description:
      "Distribución, tapicería y piezas que convierten tu sala en un espacio para recibir y descansar con estilo.",
  },
  {
    icon: UtensilsCrossed,
    title: "Comedores",
    description:
      "Mesas, iluminación y detalles pensados para los momentos que reúnen a tu familia.",
  },
  {
    icon: BedDouble,
    title: "Dormitorios",
    description:
      "Ambientes serenos y funcionales, diseñados para descansar mejor cada noche.",
  },
  {
    icon: Sparkles,
    title: "Decoración",
    description:
      "Textiles, arte y accesorios que dan carácter final y calidez a cada rincón.",
  },
  {
    icon: UserRound,
    title: "Asesoría personalizada",
    description:
      "Acompañamiento uno a uno, desde el primer boceto hasta la última pieza instalada.",
  },
  {
    icon: Truck,
    title: "Envíos a todo el Ecuador",
    description:
      "Coordinación logística completa para que recibas tus muebles sin complicaciones.",
  },
  {
    icon: Globe2,
    title: "Asesoría para ecuatorianos en EE. UU.",
    description:
      "Diseñamos a distancia el hogar de tu familia en Ecuador, con reuniones virtuales y reportes visuales.",
  },
];

export type ProcessStep = {
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Agenda tu asesoría",
    description:
      "Escríbenos por WhatsApp y coordinamos una primera conversación sobre tu proyecto.",
  },
  {
    title: "Analizamos tu espacio",
    description:
      "Visitamos o revisamos a distancia las medidas, la luz y el estilo de vida de tu hogar.",
  },
  {
    title: "Diseñamos la propuesta",
    description:
      "Creamos una propuesta visual con distribución, paleta y piezas seleccionadas para ti.",
  },
  {
    title: "Elegimos muebles",
    description:
      "Seleccionamos junto a ti cada pieza, respetando presupuesto, calidad y estilo.",
  },
  {
    title: "Coordinamos el envío",
    description:
      "Gestionamos la logística y entrega, en cualquier ciudad del Ecuador.",
  },
  {
    title: "Transformamos tu hogar",
    description:
      "Instalamos, acomodamos y dejamos listo el espacio que siempre imaginaste.",
  },
];

export type GalleryCategory = "Salas" | "Comedores" | "Dormitorios" | "Decoración";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  title: string;
  image: string;
  width: number;
  height: number;
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "Salas", title: "Sala Cálida Contemporánea", image: "/images/gallery-1.png", width: 900, height: 1100 },
  { id: "g2", category: "Comedores", title: "Comedor Nogal y Lino", image: "/images/gallery-2.png", width: 900, height: 900 },
  { id: "g3", category: "Dormitorios", title: "Dormitorio Principal Sereno", image: "/images/gallery-3.png", width: 900, height: 1200 },
  { id: "g4", category: "Decoración", title: "Detalles en Dorado y Lino", image: "/images/gallery-4.png", width: 900, height: 950 },
  { id: "g5", category: "Salas", title: "Sala de Doble Altura", image: "/images/gallery-5.png", width: 900, height: 1150 },
  { id: "g6", category: "Comedores", title: "Comedor Familiar Abierto", image: "/images/gallery-6.png", width: 900, height: 900 },
  { id: "g7", category: "Dormitorios", title: "Habitación Juvenil", image: "/images/gallery-7.png", width: 900, height: 1050 },
  { id: "g8", category: "Decoración", title: "Rincón de Lectura", image: "/images/gallery-8.png", width: 900, height: 950 },
];

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "María Gómez",
    location: "Cuenca, Ecuador",
    quote:
      "Paola entendió exactamente lo que queríamos. Nuestra sala ahora se siente como de revista, pero muy nuestra.",
    avatar: "/images/testimonial-1.svg",
  },
  {
    name: "Roberto Torres",
    location: "Nueva Jersey, EE. UU.",
    quote:
      "Diseñó a distancia el departamento de mi mamá en Cuenca. El proceso fue transparente y el resultado, impecable.",
    avatar: "/images/testimonial-2.svg",
  },
  {
    name: "Andrea Vintimilla",
    location: "Guayaquil, Ecuador",
    quote:
      "Profesionalismo total desde la primera reunión. Cumplió tiempos, presupuesto y superó nuestras expectativas.",
    avatar: "/images/testimonial-3.svg",
  },
];
