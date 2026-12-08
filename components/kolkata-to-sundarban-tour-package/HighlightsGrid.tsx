import { HighlightCard } from "./HighlightCard";

const items = [
  {
    title: "Pickup & Transfer",
    description:
      "Convenient AC vehicle pickup from Science City, Howrah, or Sealdah with a comfortable drop-off at Godkhali ferry ghat.",
    image: "/assets/pickup.webp",
    alt: "AC vehicle pickup and transfer from Kolkata to Godkhali ferry ghat",
  },
  {
    title: "Comfortable Stay",
    description:
      "Pre-booked cozy resorts or hotels close to nature so you can relax after the day’s adventures.",
    image: "/assets/sonarbanglahotel.webp",
    alt: "Hotel stay",
  },
  {
    title: "Boat Safari & Wildlife",
    description:
      "Explore the mangrove creeks on guided boat safaris and experience Sundarban’s unique estuarine wildlife.",
    image: "/assets/houseboat.webp",
    alt: "Boat safari",
  },
];

export const HighlightsGrid = () => {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <HighlightCard
          key={it.title}
          title={it.title}
          description={it.description}
          image={it.image}
          alt={it.alt}
        />
      ))}
    </div>
  );
};
