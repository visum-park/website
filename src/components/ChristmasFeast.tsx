import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import FeastFlyer from "../assets/christmas/feast-2026.jpg";
import { useTheme } from "../context/ThemeContext";

// After this moment the section quietly hides itself so an old promo
// doesn't linger on the site into the new year.
const PROMOTION_END = new Date("2026-12-27T00:00:00+03:00");

const RESERVATION_PHONE_DISPLAY = "0740 926 266";
const RESERVATION_PHONE_TEL = "+254740926266";
const WHATSAPP_URL =
  "https://wa.me/254740926266?text=Hi%2C%20I%27d%20like%20to%20reserve%20a%20Christmas%20Family%20Feast%20platter.";
const RESERVATION_EMAIL = "visumparkhotel@yahoo.com";

const platters = [
  { name: "Kienyeji Whole Chicken Feast", price: "KES 3,500" },
  { name: "Whole Capon Chicken Feast", price: "KES 3,000" },
  { name: "Visum Special Beef Platter", price: "KES 4,000" },
  { name: "Visum Special Mbuzi Platter", price: "KES 4,500" },
];

const ChristmasFeast = () => {
  const { darkMode } = useTheme();

  if (new Date() >= PROMOTION_END) return null;

  return (
    <section
      id="christmas"
      className="relative py-24 px-6 lg:px-12 overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: darkMode ? "#0b1a12" : "#f7faf7" }}>
      {/* Decorative corner washes (green + muted red) — subtle, not tacky */}
      <div
        aria-hidden
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: "#2D4B37" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: "#B91C1C" }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-14">
          <span
            className="inline-block px-4 py-1 rounded-full text-xs md:text-sm tracking-widest uppercase"
            style={{
              color: "#BC9F64",
              border: "1px solid #BC9F64",
            }}>
            Seasonal · Christmas 2026
          </span>
          <h2
            className="mt-6 text-4xl md:text-5xl tracking-tight"
            style={{
              color: darkMode ? "#ffffff" : "#111111",
              fontWeight: 600,
            }}>
            The Christmas Family Feast
          </h2>
          <div
            className="w-20 h-[2px] mx-auto mt-6 mb-6"
            style={{ backgroundColor: "#BC9F64" }}
          />
          <p
            className="max-w-2xl mx-auto text-lg leading-relaxed"
            style={{ color: darkMode ? "#9ca3af" : "#555" }}>
            A bouncing castle, face painting, and freshly prepared family
            platters — together at Visum Park Hotel, Machakos. Reserve a table
            while slots are open.
          </p>
        </motion.div>

        {/* Content: poster + readable details */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Poster */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl overflow-hidden"
            style={{
              boxShadow:
                "0 25px 60px -15px rgba(45, 75, 55, 0.35), 0 0 0 1px rgba(188, 159, 100, 0.25)",
            }}>
            <a
              href={`tel:${RESERVATION_PHONE_TEL}`}
              aria-label="Call Visum Park Hotel to reserve"
              className="block">
              <img
                src={FeastFlyer}
                alt="Visum Park Hotel — Christmas Family Feast 2026 poster"
                className="w-full h-auto block"
                loading="lazy"
              />
            </a>
          </motion.div>

          {/* Details & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}>
            <h3
              className="text-2xl md:text-3xl mb-2"
              style={{
                color: darkMode ? "#ffffff" : "#111111",
                fontWeight: 600,
              }}>
              Our Christmas Family Platters
            </h3>
            <p
              className="mb-6 text-xs md:text-sm tracking-widest uppercase"
              style={{ color: "#BC9F64" }}>
              All platters serve approximately 5 people
            </p>

            <ul className="space-y-3 mb-8">
              {platters.map((p) => (
                <li
                  key={p.name}
                  className="flex items-start justify-between gap-4 pb-3 border-b"
                  style={{
                    borderColor: darkMode
                      ? "rgba(188, 159, 100, 0.22)"
                      : "rgba(45, 75, 55, 0.15)",
                  }}>
                  <span
                    className="text-base md:text-lg"
                    style={{ color: darkMode ? "#e5e7eb" : "#222" }}>
                    {p.name}
                  </span>
                  <span
                    className="whitespace-nowrap text-base md:text-lg"
                    style={{ color: "#BC9F64", fontWeight: 600 }}>
                    {p.price}
                  </span>
                </li>
              ))}
            </ul>

            <div
              className="rounded-xl p-4 mb-8 text-sm leading-relaxed"
              style={{
                backgroundColor: darkMode
                  ? "rgba(188, 159, 100, 0.08)"
                  : "rgba(188, 159, 100, 0.12)",
                color: darkMode ? "#d1d5db" : "#444",
              }}>
              <div className="mb-2">
                <strong style={{ color: darkMode ? "#fff" : "#111" }}>
                  Included with every platter:
                </strong>{" "}
                choose any 4 of &mdash; 2 ugali, 2 chapatis, 1 rice, seasonal
                vegetables.
              </div>
              <div>
                <strong style={{ color: darkMode ? "#fff" : "#111" }}>
                  Add-ons:
                </strong>{" "}
                chips (KES 400) &middot; sausages, 2 pc (KES 300) &middot; soda
                (KES 150) &middot; Delmonte juice (KES 600).
              </div>
            </div>

            <div
              className="flex items-center gap-2 mb-6 text-sm"
              style={{ color: darkMode ? "#9ca3af" : "#555" }}>
              <MapPin className="w-4 h-4" style={{ color: "#BC9F64" }} />
              Visum Park Hotel, Machakos
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${RESERVATION_PHONE_TEL}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white font-medium transition hover:brightness-110"
                style={{
                  backgroundColor: "#2D4B37",
                  boxShadow: "0 8px 20px rgba(45, 75, 55, 0.35)",
                }}>
                <Phone className="w-4 h-4" />
                Call {RESERVATION_PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white font-medium transition hover:brightness-110"
                style={{ backgroundColor: "#25D366" }}>
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`mailto:${RESERVATION_EMAIL}?subject=Christmas%20Family%20Feast%20Reservation`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-medium transition hover:bg-[#BC9F64]/10"
                style={{
                  color: "#BC9F64",
                  border: "1.5px solid #BC9F64",
                }}>
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChristmasFeast;
