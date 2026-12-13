import { FormEvent, ReactNode, useMemo, useState } from "react";
import heroImage from "./assets/airport-suv.png";

type Screen =
  | "login"
  | "logout"
  | "dashboard"
  | "vehicles"
  | "booking"
  | "prediction"
  | "payment"
  | "admin";
type UserRole = "customer" | "admin";
type IconName =
  | "arrow"
  | "bell"
  | "calendar"
  | "car"
  | "card"
  | "chart"
  | "check"
  | "chevron"
  | "clock"
  | "dashboard"
  | "filter"
  | "fuel"
  | "gear"
  | "logout"
  | "menu"
  | "search"
  | "shield"
  | "spark"
  | "star"
  | "users"
  | "x";

const iconPaths: Record<IconName, ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  car: (
    <>
      <path d="M5 17H3v-5l2-2 2-5h10l2 5 2 2v5h-2" />
      <path d="M5 17v2h3v-2h8v2h3v-2M5 10h14M7 14h.01M17 14h.01" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V9M10 19V5M16 19v-7M22 19V3M2 19h22" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4 4L19 6" />
    </>
  ),
  chevron: (
    <>
      <path d="m9 18 6-6-6-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  filter: (
    <>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </>
  ),
  fuel: (
    <>
      <path d="M5 21V4h10v17M3 21h14M8 8h4" />
      <path d="M15 7h2l3 3v7a2 2 0 0 1-4 0v-5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V3h4v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.2 4.2L17 9l-3.8 1.8L12 15l-1.2-4.2L7 9l3.8-1.8L12 3ZM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7L5 15ZM19 12l.7 2.3 2.3.7-2.3.7L19 18l-.7-2.3L16 15l2.3-.7L19 12Z" />
    </>
  ),
  star: (
    <>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  x: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
};

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {iconPaths[name]}
    </svg>
  );
}

const vehicles = [
  {
    id: 1,
    name: "Toyota RAV4",
    type: "SUV",
    price: 72,
    rating: 4.9,
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    image:
      "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=900&q=85",
    badge: "Top choice",
  },
  {
    id: 2,
    name: "BMW 3 Series",
    type: "Luxury",
    price: 118,
    rating: 4.8,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85",
    badge: "Popular",
  },
  {
    id: 3,
    name: "Tesla Model 3",
    type: "Electric",
    price: 96,
    rating: 4.9,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=85",
    badge: "Eco pick",
  },
  {
    id: 4,
    name: "Volkswagen Golf",
    type: "Compact",
    price: 54,
    rating: 4.7,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    image:
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=85",
    badge: "Best value",
  },
  {
    id: 5,
    name: "Volvo XC60",
    type: "SUV",
    price: 104,
    rating: 4.8,
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    image:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=85",
    badge: "Premium",
  },
  {
    id: 6,
    name: "Mercedes C-Class",
    type: "Luxury",
    price: 126,
    rating: 4.9,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85",
    badge: "Limited",
  },
];

const navItems: { label: string; screen: Screen; icon: IconName }[] = [
  { label: "Overview", screen: "dashboard", icon: "dashboard" },
  { label: "Find a car", screen: "vehicles", icon: "car" },
  { label: "AI price predictor", screen: "prediction", icon: "spark" },
  { label: "My bookings", screen: "booking", icon: "calendar" },
  { label: "Payments", screen: "payment", icon: "card" },
  { label: "Admin console", screen: "admin", icon: "chart" },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F4A261] text-[#142D4E] shadow-[0_8px_20px_rgba(244,162,97,.25)]">
        <Icon name="car" size={22} />
      </div>
      {!compact && (
        <div>
          <div className="text-[17px] font-extrabold tracking-tight text-white">26RP02126</div>
          <div className="text-[9px] font-bold uppercase tracking-[.2em] text-white/50">
            Drive intelligence
          </div>
        </div>
      )}
    </div>
  );
}

function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-[#F4A261] text-[#142D4E] hover:bg-[#ffb477] shadow-[0_8px_20px_rgba(244,162,97,.2)]"
      : variant === "secondary"
        ? "border border-[#D8E2EB] bg-white text-[#142D4E] hover:border-[#247BA0] hover:text-[#247BA0]"
        : "text-[#526577] hover:bg-[#EDF3F7] hover:text-[#142D4E]";
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition ${styles} ${className}`}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}

function PageTitle({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <div className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#247BA0]">
          {eyebrow}
        </div>
        <h1 className="text-3xl font-extrabold tracking-[-.035em] text-[#142D4E] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6D7E8D]">{description}</p>
      </div>
      {action}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  note,
  accent = false,
}: {
  icon: IconName;
  label: string;
  value: string;
  note: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 ${accent ? "border-[#247BA0] bg-[#247BA0] text-white" : "border-[#E4EBF0] bg-white text-[#142D4E]"}`}
    >
      <div
        className={`mb-5 grid h-10 w-10 place-items-center rounded-xl ${accent ? "bg-white/15 text-white" : "bg-[#EAF4F8] text-[#247BA0]"}`}
      >
        <Icon name={icon} />
      </div>
      <div className={`text-xs font-bold ${accent ? "text-white/70" : "text-[#778796]"}`}>
        {label}
      </div>
      <div className="mt-1 text-2xl font-extrabold">{value}</div>
      <div className={`mt-2 text-xs ${accent ? "text-white/65" : "text-[#8B99A6]"}`}>{note}</div>
    </div>
  );
}

function VehicleCard({ vehicle, onBook }: { vehicle: (typeof vehicles)[0]; onBook: () => void }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E1E9EF] bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(20,45,78,.12)]">
      <div className="relative h-48 overflow-hidden bg-[#DCE7ED]">
        <img
          alt={`${vehicle.name} rental vehicle`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          src={vehicle.image}
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.08em] text-[#142D4E] shadow-sm">
          {vehicle.badge}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[.1em] text-[#247BA0]">
              {vehicle.type}
            </div>
            <h3 className="mt-1 text-lg font-extrabold text-[#142D4E]">{vehicle.name}</h3>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#142D4E]">
            <Icon className="fill-[#F4A261] text-[#F4A261]" name="star" size={14} />
            {vehicle.rating}
          </div>
        </div>
        <div className="my-4 flex gap-3 border-y border-[#EDF1F4] py-3 text-[11px] font-semibold text-[#70808F]">
          <span>{vehicle.seats} seats</span>
          <span>•</span>
          <span>{vehicle.transmission}</span>
          <span>•</span>
          <span>{vehicle.fuel}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-extrabold text-[#142D4E]">${vehicle.price}</span>
            <span className="text-xs text-[#7D8C99]"> / day</span>
          </div>
          <Button onClick={onBook}>
            Book now <Icon name="arrow" size={16} />
          </Button>
        </div>
      </div>
    </article>
  );
}

function Dashboard({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <>
      <PageTitle
        eyebrow="Customer dashboard"
        title="Good morning, Alex."
        description="Your next drive is only a few clicks away. Browse smart recommendations tailored to your preferences."
        action={
          <Button onClick={() => navigate("vehicles")}>
            <Icon name="search" size={17} /> Search cars
          </Button>
        }
      />
      <section className="relative mb-7 min-h-[300px] overflow-hidden rounded-[26px] bg-[#142D4E]">
        <img
          alt="Premium SUV waiting at an airport terminal"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          src={heroImage}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#142D4E] via-[#142D4E]/85 to-transparent" />
        <div className="relative z-10 max-w-xl px-7 py-10 sm:px-10 sm:py-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-white">
            <Icon name="spark" size={14} /> AI-powered rental
          </div>
          <h2 className="max-w-md text-3xl font-extrabold leading-tight tracking-[-.03em] text-white sm:text-4xl">
            A better car, picked for your journey.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
            Our prediction engine finds the right vehicle at the right price, based on demand and
            your travel plans.
          </p>
          <Button className="mt-6" onClick={() => navigate("prediction")}>
            Try smart prediction <Icon name="arrow" size={17} />
          </Button>
        </div>
      </section>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="car" label="Available now" note="+12 added this week" value="48 vehicles" />
        <StatCard
          accent
          icon="calendar"
          label="Active bookings"
          note="Toyota RAV4 · until Jun 22"
          value="1 booking"
        />
        <StatCard
          icon="clock"
          label="Upcoming trips"
          note="Next pickup in 6 days"
          value="2 planned"
        />
        <StatCard
          icon="spark"
          label="Smart savings"
          note="From AI-priced rentals"
          value="$186 saved"
        />
      </div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D4E]">Recommended for you</h2>
          <p className="mt-1 text-xs text-[#7A8996]">
            Based on comfort, trip history and current demand
          </p>
        </div>
        <button
          className="text-xs font-extrabold text-[#247BA0]"
          onClick={() => navigate("vehicles")}
        >
          View all vehicles
        </button>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {vehicles.slice(0, 3).map((vehicle) => (
          <VehicleCard key={vehicle.id} onBook={() => navigate("booking")} vehicle={vehicle} />
        ))}
      </div>
    </>
  );
}

function VehicleListing({ navigate }: { navigate: (screen: Screen) => void }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = vehicles.filter(
    (vehicle) =>
      (filter === "All" || vehicle.type === filter) &&
      vehicle.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageTitle
        eyebrow="Vehicle marketplace"
        title="Find your ideal drive"
        description="Compare real-time availability, smart pricing and the features that matter for your next trip."
      />
      <div className="mb-6 rounded-2xl border border-[#E1E9EF] bg-white p-4 shadow-[0_8px_25px_rgba(20,45,78,.04)]">
        <div className="flex flex-col gap-3 md:flex-row">
          <label className="flex flex-1 items-center gap-3 rounded-xl bg-[#F4F7FA] px-4 py-3 text-[#7B8996]">
            <Icon name="search" size={18} />
            <input
              className="w-full bg-transparent text-sm text-[#142D4E] outline-none placeholder:text-[#94A1AC]"
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by make or model"
              value={query}
            />
          </label>
          <div className="flex gap-2 overflow-auto">
            {["All", "SUV", "Compact", "Luxury", "Electric"].map((type) => (
              <button
                className={`whitespace-nowrap rounded-xl px-4 py-3 text-xs font-extrabold transition ${filter === type ? "bg-[#142D4E] text-white" : "bg-[#F4F7FA] text-[#607282] hover:bg-[#E8F0F5]"}`}
                key={type}
                onClick={() => setFilter(type)}
              >
                {type}
              </button>
            ))}
          </div>
          <Button variant="secondary">
            <Icon name="filter" size={17} /> More filters
          </Button>
        </div>
      </div>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-bold text-[#142D4E]">{filtered.length} vehicles available</p>
        <select className="rounded-lg border border-[#DDE6EC] bg-white px-3 py-2 text-xs font-bold text-[#526577]">
          <option>Recommended</option>
          <option>Price: low to high</option>
          <option>Rating</option>
        </select>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((vehicle) => (
          <VehicleCard key={vehicle.id} onBook={() => navigate("booking")} vehicle={vehicle} />
        ))}
      </div>
    </>
  );
}

function Booking({ navigate }: { navigate: (screen: Screen) => void }) {
  const [pickup, setPickup] = useState("2026-06-16");
  const [returnDate, setReturnDate] = useState("2026-06-21");
  const days = Math.max(
    1,
    Math.round((new Date(returnDate).getTime() - new Date(pickup).getTime()) / 86400000),
  );
  const subtotal = days * 72;
  return (
    <>
      <PageTitle
        eyebrow="Reserve your vehicle"
        title="Complete your booking"
        description="Review your selected car and confirm the dates for your journey."
      />
      <div className="grid gap-6 xl:grid-cols-[1.45fr_.8fr]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-[#E1E9EF] bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#142D4E]">Selected vehicle</h2>
              <button
                className="text-xs font-bold text-[#247BA0]"
                onClick={() => navigate("vehicles")}
              >
                Change vehicle
              </button>
            </div>
            <div className="flex flex-col gap-5 sm:flex-row">
              <img
                alt="Toyota RAV4"
                className="h-40 w-full rounded-xl object-cover sm:w-56"
                src={vehicles[0].image}
              />
              <div className="flex flex-1 flex-col justify-center">
                <div className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#247BA0]">
                  Premium SUV
                </div>
                <h3 className="mt-1 text-2xl font-extrabold text-[#142D4E]">Toyota RAV4</h3>
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs font-semibold text-[#677887]">
                  <span className="flex items-center gap-1">
                    <Icon name="users" size={15} /> 5 seats
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="gear" size={15} /> Auto
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="fuel" size={15} /> Hybrid
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section className="rounded-2xl border border-[#E1E9EF] bg-white p-5 sm:p-6">
            <h2 className="mb-5 text-lg font-extrabold text-[#142D4E]">Trip details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-[#526577]">
                Pickup date
                <div className="relative mt-2">
                  <Icon
                    className="absolute left-4 top-3.5 text-[#247BA0]"
                    name="calendar"
                    size={18}
                  />
                  <input
                    className="w-full rounded-xl border border-[#DDE6EC] px-4 py-3 pl-11 text-sm text-[#142D4E] outline-none focus:border-[#247BA0]"
                    onChange={(e) => setPickup(e.target.value)}
                    type="date"
                    value={pickup}
                  />
                </div>
              </label>
              <label className="text-xs font-bold text-[#526577]">
                Return date
                <div className="relative mt-2">
                  <Icon
                    className="absolute left-4 top-3.5 text-[#247BA0]"
                    name="calendar"
                    size={18}
                  />
                  <input
                    className="w-full rounded-xl border border-[#DDE6EC] px-4 py-3 pl-11 text-sm text-[#142D4E] outline-none focus:border-[#247BA0]"
                    onChange={(e) => setReturnDate(e.target.value)}
                    type="date"
                    value={returnDate}
                  />
                </div>
              </label>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-[#526577]">
                Pickup location
                <select className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm text-[#142D4E]">
                  <option>Kigali International Airport</option>
                  <option>Kigali City Centre</option>
                </select>
              </label>
              <label className="text-xs font-bold text-[#526577]">
                Pickup time
                <select className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm text-[#142D4E]">
                  <option>10:00 AM</option>
                  <option>12:00 PM</option>
                  <option>3:00 PM</option>
                </select>
              </label>
            </div>
          </section>
        </div>
        <aside className="h-fit rounded-2xl bg-[#142D4E] p-6 text-white xl:sticky xl:top-6">
          <div className="text-[10px] font-extrabold uppercase tracking-[.14em] text-[#F4A261]">
            Price summary
          </div>
          <h2 className="mt-2 text-xl font-extrabold">Your rental</h2>
          <div className="my-6 space-y-4 border-y border-white/10 py-5 text-sm">
            <div className="flex justify-between text-white/65">
              <span>Rental duration</span>
              <strong className="text-white">{days} days</strong>
            </div>
            <div className="flex justify-between text-white/65">
              <span>
                ${vehicles[0].price} × {days} days
              </span>
              <span className="text-white">${subtotal}</span>
            </div>
            <div className="flex justify-between text-white/65">
              <span>Service fee</span>
              <span className="text-white">$24</span>
            </div>
            <div className="flex justify-between text-white/65">
              <span>Protection plan</span>
              <span className="font-bold text-[#8ED1B2]">Included</span>
            </div>
          </div>
          <div className="mb-6 flex items-end justify-between">
            <span className="text-sm font-bold">Estimated total</span>
            <span className="text-3xl font-extrabold">${subtotal + 24}</span>
          </div>
          <Button className="w-full" onClick={() => navigate("payment")}>
            Continue to payment <Icon name="arrow" size={17} />
          </Button>
          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-semibold text-white/45">
            <Icon name="shield" size={14} /> Free cancellation up to 24 hours before pickup
          </div>
        </aside>
      </div>
    </>
  );
}

function Prediction({ navigate }: { navigate: (screen: Screen) => void }) {
  const [duration, setDuration] = useState(5);
  const [vehicleType, setVehicleType] = useState("SUV");
  const [predicted, setPredicted] = useState(false);
  const daily =
    vehicleType === "Luxury"
      ? 116
      : vehicleType === "Electric"
        ? 92
        : vehicleType === "Compact"
          ? 51
          : 74;
  return (
    <>
      <PageTitle
        eyebrow="Machine learning lab"
        title="Predict your rental price"
        description="Our model analyses vehicle type, rental duration and demand patterns to estimate your best available rate."
      />
      <div className="grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
        <section className="rounded-2xl border border-[#E1E9EF] bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF4F8] text-[#247BA0]">
              <Icon name="spark" />
            </div>
            <div>
              <h2 className="font-extrabold text-[#142D4E]">Trip characteristics</h2>
              <p className="text-xs text-[#82909C]">Adjust values to run a prediction</p>
            </div>
          </div>
          <div className="space-y-5">
            <label className="block text-xs font-bold text-[#526577]">
              Vehicle category
              <select
                className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm text-[#142D4E]"
                onChange={(e) => {
                  setVehicleType(e.target.value);
                  setPredicted(false);
                }}
                value={vehicleType}
              >
                <option>SUV</option>
                <option>Compact</option>
                <option>Luxury</option>
                <option>Electric</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-[#526577]">
              Fuel preference
              <select className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm text-[#142D4E]">
                <option>Hybrid</option>
                <option>Petrol</option>
                <option>Electric</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-[#526577]">
              Rental duration <span className="float-right text-[#247BA0]">{duration} days</span>
              <input
                className="mt-4 w-full accent-[#247BA0]"
                max="21"
                min="1"
                onChange={(e) => {
                  setDuration(Number(e.target.value));
                  setPredicted(false);
                }}
                type="range"
                value={duration}
              />
              <div className="flex justify-between text-[10px] font-semibold text-[#96A2AC]">
                <span>1 day</span>
                <span>21 days</span>
              </div>
            </label>
            <label className="block text-xs font-bold text-[#526577]">
              Pickup period
              <select className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm text-[#142D4E]">
                <option>Weekday</option>
                <option>Weekend</option>
                <option>Public holiday</option>
              </select>
            </label>
          </div>
          <Button className="mt-7 w-full" onClick={() => setPredicted(true)}>
            <Icon name="spark" size={17} /> Generate prediction
          </Button>
        </section>
        <div className="space-y-5">
          <section
            className={`relative overflow-hidden rounded-2xl bg-[#142D4E] p-7 text-white transition ${predicted ? "ring-4 ring-[#F4A261]/25" : ""}`}
          >
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#247BA0]/40 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-[#F4A261]">
                  ML price estimate
                </span>
                <span className="rounded-full bg-[#73C69B]/15 px-3 py-1 text-[10px] font-bold text-[#8ED1B2]">
                  94% confidence
                </span>
              </div>
              <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-5xl font-extrabold tracking-tight">${daily * duration}</div>
                  <p className="mt-2 text-sm text-white/55">
                    ${daily} predicted daily rate · {duration} days
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 px-4 py-3">
                  <div className="text-[10px] text-white/50">Market range</div>
                  <div className="mt-1 font-bold">
                    ${daily * duration - 38} – ${daily * duration + 64}
                  </div>
                </div>
              </div>
              <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#247BA0] to-[#F4A261]" />
              </div>
              <div className="mt-3 flex justify-between text-[10px] text-white/45">
                <span>Low demand</span>
                <span className="font-bold text-[#F4A261]">Moderate demand</span>
                <span>High demand</span>
              </div>
            </div>
          </section>
          <section className="rounded-2xl border border-[#E1E9EF] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-extrabold text-[#142D4E]">Best match for this prediction</h2>
                <p className="mt-1 text-xs text-[#82909C]">
                  High availability and strong value score
                </p>
              </div>
              <span className="rounded-lg bg-[#EAF6F0] px-3 py-1.5 text-[10px] font-extrabold text-[#38845F]">
                92% match
              </span>
            </div>
            <div className="flex flex-col gap-5 sm:flex-row">
              <img
                alt="Recommended Toyota RAV4"
                className="h-40 w-full rounded-xl object-cover sm:w-52"
                src={vehicles[0].image}
              />
              <div className="flex flex-1 flex-col justify-center">
                <div className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#247BA0]">
                  {vehicleType}
                </div>
                <h3 className="mt-1 text-xl font-extrabold text-[#142D4E]">Toyota RAV4</h3>
                <p className="mt-2 text-xs leading-5 text-[#748492]">
                  Efficient hybrid performance with space for five and excellent demand-adjusted
                  value.
                </p>
                <Button className="mt-4 self-start" onClick={() => navigate("booking")}>
                  Choose this vehicle <Icon name="arrow" size={16} />
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

function Payment({ navigate }: { navigate: (screen: Screen) => void }) {
  const [paid, setPaid] = useState(false);
  if (paid)
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-xl items-center justify-center text-center">
        <div>
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#E7F5EE] text-[#35825E]">
            <Icon name="check" size={38} />
          </div>
          <div className="mt-6 text-[11px] font-extrabold uppercase tracking-[.14em] text-[#247BA0]">
            Payment confirmed
          </div>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#142D4E]">
            You're ready to drive.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#718190]">
            Booking <strong>#CR-260621</strong> is confirmed. A receipt and pickup instructions have
            been sent to your email.
          </p>
          <Button className="mt-7" onClick={() => navigate("dashboard")}>
            Return to dashboard <Icon name="arrow" size={17} />
          </Button>
        </div>
      </div>
    );
  return (
    <>
      <PageTitle
        eyebrow="Secure checkout"
        title="Payment details"
        description="Complete your reservation with our encrypted payment process."
      />
      <div className="grid gap-6 xl:grid-cols-[1.1fr_.7fr]">
        <section className="rounded-2xl border border-[#E1E9EF] bg-white p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#142D4E]">Payment method</h2>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#53806B]">
              <Icon name="shield" size={15} /> 256-bit secured
            </div>
          </div>
          <div className="mb-6 grid gap-3 sm:grid-cols-3">
            <button className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#247BA0] bg-[#F0F8FB] p-4 text-xs font-extrabold text-[#142D4E]">
              <Icon name="card" size={18} /> Credit card
            </button>
            <button className="rounded-xl border border-[#DDE6EC] p-4 text-xs font-extrabold text-[#647584]">
              Mobile money
            </button>
            <button className="rounded-xl border border-[#DDE6EC] p-4 text-xs font-extrabold text-[#647584]">
              Bank transfer
            </button>
          </div>
          <div className="space-y-4">
            <label className="block text-xs font-bold text-[#526577]">
              Cardholder name
              <input
                className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm outline-none focus:border-[#247BA0]"
                placeholder="Alex Morgan"
              />
            </label>
            <label className="block text-xs font-bold text-[#526577]">
              Card number
              <div className="relative mt-2">
                <Icon className="absolute left-4 top-3.5 text-[#247BA0]" name="card" size={18} />
                <input
                  className="w-full rounded-xl border border-[#DDE6EC] px-4 py-3 pl-11 text-sm outline-none focus:border-[#247BA0]"
                  placeholder="4242 4242 4242 4242"
                />
              </div>
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="text-xs font-bold text-[#526577]">
                Expiry
                <input
                  className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm outline-none focus:border-[#247BA0]"
                  placeholder="MM / YY"
                />
              </label>
              <label className="text-xs font-bold text-[#526577]">
                CVV
                <input
                  className="mt-2 w-full rounded-xl border border-[#DDE6EC] px-4 py-3 text-sm outline-none focus:border-[#247BA0]"
                  placeholder="•••"
                />
              </label>
            </div>
          </div>
        </section>
        <aside className="h-fit rounded-2xl border border-[#E1E9EF] bg-white p-6">
          <h2 className="text-lg font-extrabold text-[#142D4E]">Booking summary</h2>
          <div className="my-5 flex gap-4 border-b border-[#E8EDF1] pb-5">
            <img
              alt="Toyota RAV4"
              className="h-20 w-24 rounded-lg object-cover"
              src={vehicles[0].image}
            />
            <div>
              <div className="text-xs font-bold text-[#247BA0]">SUV · HYBRID</div>
              <div className="mt-1 font-extrabold text-[#142D4E]">Toyota RAV4</div>
              <div className="mt-1 text-[11px] text-[#7D8B97]">Jun 16 – Jun 21 · 5 days</div>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-[#71808E]">
              <span>Rental subtotal</span>
              <span className="font-bold text-[#142D4E]">$360</span>
            </div>
            <div className="flex justify-between text-[#71808E]">
              <span>Service fee</span>
              <span className="font-bold text-[#142D4E]">$24</span>
            </div>
            <div className="flex justify-between text-[#71808E]">
              <span>Protection</span>
              <span className="font-bold text-[#398361]">Included</span>
            </div>
          </div>
          <div className="my-5 flex items-end justify-between border-t border-[#E8EDF1] pt-5">
            <span className="font-extrabold text-[#142D4E]">Total due</span>
            <span className="text-3xl font-extrabold text-[#142D4E]">$384</span>
          </div>
          <Button className="w-full" onClick={() => setPaid(true)}>
            Pay $384 securely <Icon name="shield" size={16} />
          </Button>
        </aside>
      </div>
    </>
  );
}

function Admin() {
  const rows = [
    ["#CR-260621", "Alex Morgan", "Toyota RAV4", "Jun 16 – 21", "$384", "Confirmed"],
    ["#CR-260620", "Diane Umutesi", "Tesla Model 3", "Jun 18 – 22", "$412", "Pending"],
    ["#CR-260619", "James Niyonzima", "BMW 3 Series", "Jun 14 – 17", "$378", "Active"],
    ["#CR-260618", "Sarah Lee", "Volkswagen Golf", "Jun 20 – 24", "$240", "Confirmed"],
  ];
  return (
    <>
      <PageTitle
        eyebrow="Administrator console"
        title="Fleet operations"
        description="Monitor vehicle availability, reservations, customers, payments and model performance."
        action={
          <Button>
            <Icon name="car" size={17} /> Add vehicle
          </Button>
        }
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="car" label="Fleet availability" note="78% of total fleet" value="48 / 62" />
        <StatCard
          icon="calendar"
          label="Active reservations"
          note="+8.4% from last month"
          value="127"
        />
        <StatCard icon="card" label="Monthly revenue" note="+12.6% vs. May" value="$24,860" />
        <StatCard
          accent
          icon="spark"
          label="Model accuracy"
          note="Last trained 2 days ago"
          value="94.2%"
        />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_.7fr]">
        <section className="overflow-hidden rounded-2xl border border-[#E1E9EF] bg-white">
          <div className="flex items-center justify-between p-5">
            <div>
              <h2 className="font-extrabold text-[#142D4E]">Recent reservations</h2>
              <p className="mt-1 text-xs text-[#82909C]">
                Latest booking activity across the fleet
              </p>
            </div>
            <Button variant="ghost">
              View all <Icon name="chevron" size={15} />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-xs">
              <thead className="bg-[#F4F7FA] text-[10px] uppercase tracking-[.08em] text-[#7B8995]">
                <tr>
                  {["Booking", "Customer", "Vehicle", "Dates", "Total", "Status"].map((h) => (
                    <th className="px-5 py-3 font-extrabold" key={h}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr className="border-t border-[#EDF1F4]" key={row[0]}>
                    {row.map((cell, index) => (
                      <td
                        className={`px-5 py-4 ${index === 0 || index === 2 ? "font-extrabold text-[#142D4E]" : "text-[#687988]"}`}
                        key={cell}
                      >
                        {index === 5 ? (
                          <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${cell === "Pending" ? "bg-[#FFF1E5] text-[#B66C2C]" : cell === "Active" ? "bg-[#E7F1FA] text-[#247BA0]" : "bg-[#E6F4EC] text-[#397D5D]"}`}
                          >
                            {cell}
                          </span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <aside className="rounded-2xl border border-[#E1E9EF] bg-white p-5">
          <div className="mb-6">
            <h2 className="font-extrabold text-[#142D4E]">Demand forecast</h2>
            <p className="mt-1 text-xs text-[#82909C]">Next 7 days · ML prediction</p>
          </div>
          <div className="flex h-44 items-end justify-between gap-2 border-b border-[#DCE5EB] px-2">
            {[42, 56, 48, 76, 92, 84, 64].map((height, i) => (
              <div className="flex flex-1 flex-col items-center gap-2" key={i}>
                <div
                  className={`w-full max-w-8 rounded-t-md ${i === 4 ? "bg-[#F4A261]" : "bg-[#247BA0]"}`}
                  style={{ height: `${height}%` }}
                />
                <span className="text-[9px] font-bold text-[#87949F]">
                  {["M", "T", "W", "T", "F", "S", "S"][i]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-[#F4F7FA] p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#142D4E]">
              <Icon className="text-[#247BA0]" name="spark" size={16} /> Model insight
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[#6E7E8C]">
              Demand is expected to peak Friday. Increase SUV pricing by 8–12% to optimize revenue.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

function Login({ onLogin }: { onLogin: (role: UserRole) => void }) {
  const [role, setRole] = useState<UserRole>("customer");
  const [register, setRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const credentials =
    role === "admin"
      ? { username: "admin", password: "admin123" }
      : { username: "customer", password: "user12345" };
  const changeRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setRegister(false);
    setUsername("");
    setPassword("");
    setError("");
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    if (!register && (username !== credentials.username || password !== credentials.password)) {
      setError(`Use the demo ${role} username and password shown below.`);
      return;
    }
    onLogin(register ? "customer" : role);
  };
  return (
    <div className="min-h-screen bg-[#F4F7FA] lg:grid lg:grid-cols-[1.05fr_.95fr]">
      <div className="relative hidden overflow-hidden bg-[#142D4E] lg:block">
        <img
          alt="Premium SUV at an airport"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          src={heroImage}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142D4E] via-[#142D4E]/50 to-transparent" />
        <div className="absolute left-10 top-10">
          <Logo />
        </div>
        <div className="absolute bottom-12 left-12 max-w-lg text-white">
          <div className="mb-5 h-1 w-12 rounded-full bg-[#F4A261]" />
          <h1 className="text-5xl font-extrabold leading-[1.08] tracking-[-.045em]">
            The smarter way to get moving.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-white/65">
            AI-powered recommendations, transparent pricing and a premium fleet, all in one seamless
            rental experience.
          </p>
        </div>
      </div>
      <div className="flex min-h-screen items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <div className="inline-flex rounded-xl bg-[#142D4E] p-3">
              <Logo />
            </div>
          </div>
          <div className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#247BA0]">
            {register ? "Customer registration" : "Secure account access"}
          </div>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-[#142D4E]">
            {register ? "Create your account." : "Choose how to sign in."}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#718190]">
            {register
              ? "Create an account and unlock smarter rentals."
              : "Customers manage rentals while administrators oversee the complete system."}
          </p>
          {!register && (
            <div className="mt-7 grid grid-cols-2 gap-3 rounded-2xl bg-[#EAF0F4] p-1.5">
              <button
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-extrabold transition ${role === "customer" ? "bg-white text-[#142D4E] shadow-sm" : "text-[#718190] hover:text-[#142D4E]"}`}
                onClick={() => changeRole("customer")}
                type="button"
              >
                <Icon name="users" size={17} /> Customer
              </button>
              <button
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-extrabold transition ${role === "admin" ? "bg-[#142D4E] text-white shadow-sm" : "text-[#718190] hover:text-[#142D4E]"}`}
                onClick={() => changeRole("admin")}
                type="button"
              >
                <Icon name="shield" size={17} /> Administrator
              </button>
            </div>
          )}
          <form className="mt-8 space-y-4" onSubmit={submit}>
            {register && (
              <label className="block text-xs font-bold text-[#526577]">
                Full name
                <input
                  className="mt-2 w-full rounded-xl border border-[#D8E2E9] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#247BA0]"
                  placeholder="Alex Morgan"
                  required
                />
              </label>
            )}
            <label className="block text-xs font-bold text-[#526577]">
              Username
              <input
                className="mt-2 w-full rounded-xl border border-[#D8E2E9] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#247BA0]"
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                placeholder={role === "admin" ? "Enter admin username" : "Enter customer username"}
                required
                value={username}
              />
            </label>
            <label className="block text-xs font-bold text-[#526577]">
              Password
              <input
                className={`mt-2 w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none focus:border-[#247BA0] ${error ? "border-[#D57361]" : "border-[#D8E2E9]"}`}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Minimum 8 characters"
                required
                type="password"
                value={password}
              />
              {error && (
                <span className="mt-2 block text-[11px] font-semibold text-[#C95D4A]">{error}</span>
              )}
            </label>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 font-semibold text-[#667887]">
                <input className="accent-[#247BA0]" type="checkbox" /> Remember me
              </label>
              <button className="font-bold text-[#247BA0]" type="button">
                Forgot password?
              </button>
            </div>
            <Button className="mt-2 w-full" type="submit">
              {register
                ? "Create customer account"
                : role === "admin"
                  ? "Sign in as administrator"
                  : "Sign in as customer"}{" "}
              <Icon name="arrow" size={17} />
            </Button>
          </form>
          {!register && (
            <div className="mt-5 rounded-xl border border-[#D9E5EC] bg-[#EDF5F8] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#247BA0]">
                    Prototype credentials
                  </div>
                  <p className="mt-1 text-[11px] text-[#657684]">
                    Username: <strong>{credentials.username}</strong> · Password:{" "}
                    <strong>{credentials.password}</strong>
                  </p>
                </div>
                <button
                  className="shrink-0 rounded-lg bg-white px-3 py-2 text-[10px] font-extrabold text-[#247BA0] shadow-sm"
                  onClick={() => {
                    setUsername(credentials.username);
                    setPassword(credentials.password);
                    setError("");
                  }}
                  type="button"
                >
                  Use details
                </button>
              </div>
            </div>
          )}
          <p className="mt-7 text-center text-xs text-[#718190]">
            {register ? "Already have an account?" : "New to 26RP02126?"}{" "}
            <button
              className="font-extrabold text-[#247BA0]"
              onClick={() => {
                setRegister(!register);
                setRole("customer");
                setUsername("");
                setPassword("");
                setError("");
              }}
            >
              {register ? "Sign in" : "Create account"}
            </button>
          </p>
          <div className="mt-9 flex items-center justify-center gap-2 text-[10px] font-semibold text-[#91A0AB]">
            <Icon name="shield" size={14} /> Your data is protected with enterprise-grade security
          </div>
        </div>
      </div>
    </div>
  );
}

function Logout({
  name,
  role,
  onCancel,
  onConfirm,
}: {
  name: string;
  role: UserRole;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#142D4E] p-6">
      <img
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-15"
        src={heroImage}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#142D4E] via-[#142D4E]/95 to-[#247BA0]/45" />
      <div className="relative w-full max-w-md">
        <div className="mb-7 flex justify-center">
          <Logo />
        </div>
        <section className="rounded-[28px] border border-white/10 bg-white p-7 text-center shadow-[0_28px_80px_rgba(4,18,35,.35)] sm:p-9">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#247BA0] text-lg font-extrabold text-white ring-8 ring-[#EAF4F8]">
            {role === "admin" ? "IM" : "CU"}
          </div>
          <div className="mt-5 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#247BA0]">
            {role === "admin" ? "Administrator account" : "Customer account"}
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-.035em] text-[#142D4E]">
            Ready to sign out?
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#718190]">
            {name}, you will need to enter your username and password again to access your account.
          </p>
          <div className="mt-7 space-y-3">
            <Button className="w-full" onClick={onConfirm}>
              <Icon name="logout" size={17} /> Yes, sign me out
            </Button>
            <Button className="w-full" onClick={onCancel} variant="secondary">
              Return to dashboard
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-semibold text-[#91A0AB]">
            <Icon name="shield" size={14} /> Your session is securely protected
          </div>
        </section>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [userRole, setUserRole] = useState<UserRole>("customer");
  const [mobileOpen, setMobileOpen] = useState(false);
  const account =
    userRole === "admin"
      ? { name: "ISHIMWE MUREZI Herve", label: "Administrator", initials: "IM" }
      : { name: "Customer User", label: "Customer account", initials: "CU" };
  const title = useMemo(
    () => navItems.find((item) => item.screen === screen)?.label || "Account",
    [screen],
  );
  const navigate = (next: Screen) => {
    setScreen(next);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (screen === "login")
    return (
      <Login
        onLogin={(role) => {
          setUserRole(role);
          navigate(role === "admin" ? "admin" : "dashboard");
        }}
      />
    );
  if (screen === "logout")
    return (
      <Logout
        name={account.name}
        onCancel={() => navigate(userRole === "admin" ? "admin" : "dashboard")}
        onConfirm={() => navigate("login")}
        role={userRole}
      />
    );
  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#142D4E]">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col bg-[#142D4E] px-4 py-6 transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-8 flex items-center justify-between px-2">
          <Logo />
          <button className="text-white/60 lg:hidden" onClick={() => setMobileOpen(false)}>
            <Icon name="x" />
          </button>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems
            .filter((item) => userRole === "admin" || item.screen !== "admin")
            .map((item) => (
              <button
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-bold transition ${screen === item.screen ? "bg-white/12 text-white shadow-inner" : "text-white/55 hover:bg-white/7 hover:text-white"}`}
                key={item.screen}
                onClick={() => navigate(item.screen)}
              >
                <Icon name={item.icon} size={18} />
                <span className="flex-1">{item.label}</span>
                {screen === item.screen && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F4A261]" />
                )}
              </button>
            ))}
        </nav>
        <div className="rounded-2xl border border-white/10 bg-white/[.06] p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#247BA0] text-xs font-extrabold text-white">
              {account.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-extrabold text-white">{account.name}</div>
              <div className="truncate text-[10px] text-white/45">{account.label}</div>
            </div>
            <button
              className="text-white/45 hover:text-white"
              onClick={() => navigate("logout")}
              title="Sign out"
            >
              <Icon name="logout" size={17} />
            </button>
          </div>
        </div>
      </aside>
      {mobileOpen && (
        <button
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-[#0C1C2D]/55 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[70px] items-center justify-between border-b border-[#DDE5EA] bg-[#F4F7FA]/90 px-5 backdrop-blur-lg sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              className="grid h-9 w-9 place-items-center rounded-lg bg-white text-[#142D4E] shadow-sm lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Icon name="menu" />
            </button>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[.12em] text-[#8A98A4]">
                26RP02126
              </div>
              <div className="text-sm font-extrabold text-[#142D4E]">{title}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#DCE4E9] bg-white text-[#60717F]">
              <Icon name="bell" size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#F4A261]" />
            </button>
            <div className="hidden items-center gap-2 rounded-xl bg-white px-3 py-2 sm:flex">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-[#247BA0] text-[10px] font-extrabold text-white">
                {account.initials}
              </div>
              <span className="max-w-40 truncate text-xs font-extrabold">{account.name}</span>
              <Icon className="rotate-90 text-[#8A98A4]" name="chevron" size={14} />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1500px] px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
          {screen === "dashboard" && <Dashboard navigate={navigate} />}
          {screen === "vehicles" && <VehicleListing navigate={navigate} />}
          {screen === "booking" && <Booking navigate={navigate} />}
          {screen === "prediction" && <Prediction navigate={navigate} />}
          {screen === "payment" && <Payment navigate={navigate} />}
          {screen === "admin" && <Admin />}
        </main>
      </div>
    </div>
  );
}
