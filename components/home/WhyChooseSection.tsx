import Image from "next/image";
import {
  FaBed,
  FaBowlFood,
  FaShieldHalved,
  FaLock,
  FaShip,
  FaCarSide,
  FaCamera,
  FaUserDoctor
} from "react-icons/fa6";

const features = [
  {
    icon: FaBed,
    title: "ACCOMMODATION",
    description: "Comfortable, clean resorts and hotel stays",
  },
  {
    icon: FaBowlFood,
    title: "GOOD FOOD",
    description: "Authentic, freshly prepared Bengali cuisine",
  },
  {
    icon: FaShieldHalved,
    title: "SAFETY",
    description: "Your safety is our top priority at every step",
  },
  {
    icon: FaLock,
    title: "PRIVACY",
    description: "We respect and protect our guests' privacy",
  },
  {
    icon: FaShip,
    title: "HOUSE BOAT",
    description: "Enjoy a smooth, scenic river cruise experience",
  },
  {
    icon: FaCarSide,
    title: "PICKUP & DROP",
    description: "Reliable door-to-door pickup and drop-off service",
  },
  {
    icon: FaCamera,
    title: "SIGHTSEEING",
    description: "Curated sightseeing to make your trip unforgettable",
  },
  {
    icon: FaUserDoctor,
    title: "DOCTOR ON CALL",
    description: "24/7 on-call medical assistance for emergencies",
  },
];

export const AboutSection = () => {
  return (
    <section className="py-10 md:py-16 bg-background overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div
            className="relative"
          >
            <div className="relative overflow-hidden rounded-xl h-[280px] md:h-[360px]">
              <Image
                src="/assets/Sundarban-tour-booking.webp"
                alt="sundarban tour booking"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-2 mb-6 ">
              Why Travellers Choose Our Sundarban Travel Package

            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our expertly organized Sundarban trips are designed to immerse you safely in this UNESCO World Heritage Site. For over 15 years, Sundarban Bengal Trip has been the trusted choice for wildlife enthusiasts and adventure seekers. We take care of every detail—from securing forest department permits and arranging local naturalist guides to booking eco-friendly jungle resorts.
            </p>
            <p className="text-muted-foreground leading-relaxed ">
              Whether you are a wildlife photographer, a birdwatcher, or a traveler seeking deep tranquility, our Sundarban tour packages from Kolkata balance thrilling wilderness exploration with sustainable, responsible travel practices that support local island communities.
            </p>


          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 mt-12 border-t border-dashed border-gray-200/80">
          {features.map((feature, index) => {
            let borderClasses = "border-dashed border-gray ";

            // Mobile & Tablet (2 columns, 4 rows): bottom border for first 3 rows (index 0-5)
            if (index >= 6) {
              borderClasses += "border-b-0 ";
            } else {
              borderClasses += "border-b ";
            }
            // Right border for left column (even index)
            if (index % 2 === 0) {
              borderClasses += "border-r ";
            } else {
              borderClasses += "border-r-0 ";
            }

            // Desktop (4 columns, 2 rows): bottom border for first row only (index 0-3)
            if (index >= 4) {
              borderClasses += "md:border-b-0 ";
            } else {
              borderClasses += "md:border-b ";
            }
            // Right border for cols 1-3, not col 4
            if (index % 4 === 3) {
              borderClasses += "md:border-r-0 ";
            } else {
              borderClasses += "md:border-r ";
            }

            return (
              <div
                key={feature.title}
                className={`p-3 md:p-8 flex flex-col items-center text-center transition-all duration-300 hover:bg-slate-50/50 ${borderClasses}`}
              >
                <div className=" mb-4">
                  <feature.icon className="w-12 h-12 text-secondary hover:text-primary transition-all duration-300" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-foreground text-base uppercase tracking-wider mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed text-base max-w-[250px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
