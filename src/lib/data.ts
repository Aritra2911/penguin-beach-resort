export type Room = {
  slug: string;
  name: string;
  priceInrPerNight: number;
  image: { src: string; alt: string };
  features: string[];
};

export const rooms: Room[] = [
  {
    slug: "platinum-double-bed-cottage",
    name: "Platinum Double Bed Cottage",
    priceInrPerNight: 5000,
    image: { src: "/images/rooms/platinum-double.svg", alt: "Cottage exterior" },
    features: ["Sea Facing", "Air Conditioned", "Double Bed"]
  },
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    priceInrPerNight: 4000,
    image: { src: "/images/rooms/deluxe.svg", alt: "Deluxe room interior" },
    features: ["Sea Facing", "Air Conditioned", "Double Bed"]
  },
  {
    slug: "royal-room",
    name: "Royal Room",
    priceInrPerNight: 4000,
    image: { src: "/images/rooms/royal.svg", alt: "Royal room interior" },
    features: ["Sea Facing", "Air Conditioned", "Double Bed"]
  },
  {
    slug: "platinum-triple-bed-cottage",
    name: "Platinum Triple Bed Cottage",
    priceInrPerNight: 7400,
    image: { src: "/images/rooms/platinum-triple.svg", alt: "Family cottage" },
    features: ["Sea Facing", "Air Conditioned", "Triple Bed"]
  },
  {
    slug: "oceania-sea-adjoining",
    name: "Oceania (Sea Adjoining)",
    priceInrPerNight: 7400,
    image: { src: "/images/rooms/oceania.svg", alt: "Sea adjoining view" },
    features: ["Sea Facing", "Air Conditioned", "Double Bed"]
  }
];

export type Amenity = {
  title: string;
  note?: string;
  icon: "pool" | "kids" | "jacuzzi" | "wifi" | "tv" | "pickup" | "bonfire" | "hookah";
};

export const amenities: Amenity[] = [
  { title: "Swimming Pool", icon: "pool" },
  { title: "Kids Pool", icon: "kids" },
  { title: "Jacuzzi", note: "extra charge", icon: "jacuzzi" },
  { title: "Free WiFi", icon: "wifi" },
  { title: "Cable TV", icon: "tv" },
  { title: "Pickup & Drop", note: "Bus stand & station", icon: "pickup" },
  { title: "Bonfire Arrangement", icon: "bonfire" },
  { title: "Hookah Bar", icon: "hookah" }
];

export const testimonials = [
  {
    name: "Arindam S.",
    quote:
      "Waking up to the sea view was magical. The property feels premium and the staff were very helpful."
  },
  {
    name: "Riya M.",
    quote:
      "Clean rooms, great food, and a relaxing vibe. Perfect weekend getaway from Kolkata."
  },
  {
    name: "Soham D.",
    quote:
      "Pool time with family was a highlight. Loved the ambience at night — calm and classy."
  },
  {
    name: "Nandini K.",
    quote:
      "Beautiful location and smooth check-in. The sea-facing cottages are worth it."
  }
];

export const galleryImages = [
  { src: "/images/gallery/01.svg", alt: "Resort by the sea" },
  { src: "/images/gallery/02.svg", alt: "Sunset beach view" },
  { src: "/images/gallery/03.svg", alt: "Poolside lounge" },
  { src: "/images/gallery/04.svg", alt: "Garden walkway" },
  { src: "/images/gallery/05.svg", alt: "Elegant room" },
  { src: "/images/gallery/06.svg", alt: "Dining setup" },
  { src: "/images/gallery/07.svg", alt: "Sea-facing balcony" },
  { src: "/images/gallery/08.svg", alt: "Mandarmani beach" },
  { src: "/images/gallery/09.svg", alt: "Resort evening lights" }
];

