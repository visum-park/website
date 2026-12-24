import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Gift, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Matches the ChristmasFeast section — once past this, the toast also hides.
const PROMOTION_END = new Date("2026-12-27T00:00:00+03:00");

// sessionStorage, so a refresh in the same tab session doesn't re-pop the toast,
// but a fresh visit (new day, new tab) does. Bump the suffix next Christmas.
const SESSION_KEY = "christmas-toast-dismissed-2026";

const ChristmasToast = () => {
  const { darkMode } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (new Date() >= PROMOTION_END) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // sessionStorage can throw in private-mode / embedded contexts. Carry on.
    }

    // Short delay so it doesn't race with the hero fade-in.
    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
  };

  const goToChristmas = () => {
    document
      .getElementById("christmas")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    dismiss();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-1.5rem)] max-w-xl px-0"
          role="status"
          aria-live="polite">
          <div
            className="flex items-center gap-3 pl-3 pr-2 py-2.5 rounded-full"
            style={{
              backgroundColor: darkMode
                ? "rgba(11, 26, 18, 0.96)"
                : "rgba(255, 255, 255, 0.98)",
              border: "1.5px solid #BC9F64",
              boxShadow:
                "0 14px 40px -10px rgba(45, 75, 55, 0.4), 0 0 0 1px rgba(188, 159, 100, 0.18)",
              backdropFilter: "blur(8px)",
            }}>
            <button
              onClick={goToChristmas}
              className="flex items-center gap-3 flex-1 text-left min-w-0 cursor-pointer"
              aria-label="Jump to Christmas Family Feast section">
              <span
                className="flex items-center justify-center w-9 h-9 rounded-full shrink-0"
                style={{ backgroundColor: "#BC9F64" }}>
                <Gift className="w-5 h-5 text-white" />
              </span>
              <span className="flex-1 min-w-0">
                <span
                  className="block text-sm md:text-base font-semibold truncate"
                  style={{ color: darkMode ? "#ffffff" : "#111111" }}>
                  Christmas Family Feast is on!
                </span>
                <span
                  className="flex items-center gap-1 text-xs md:text-sm mt-0.5"
                  style={{ color: darkMode ? "#9ca3af" : "#555" }}>
                  <span className="truncate">
                    Scroll down for our platters
                  </span>
                  <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                </span>
              </span>
            </button>
            <button
              onClick={dismiss}
              aria-label="Dismiss notification"
              className="shrink-0 rounded-full p-2 transition hover:bg-black/10 cursor-pointer"
              style={{ color: darkMode ? "#9ca3af" : "#555" }}>
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChristmasToast;
