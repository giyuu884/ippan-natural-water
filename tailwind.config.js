/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: "#2390D9",
          deep: "#0F5E9C",
          bg: "#EBF8FF",
        },
        aqua: "#CAF0F6",
        brandgreen: {
          DEFAULT: "#34A853",
          soft: "#E7F6EC",
        },
        ink: {
          DEFAULT: "#14344A",
          sub: "#5B7383",
        },
      },
      fontFamily: {
        round: ['"Zen Maru Gothic"', '"M PLUS Rounded 1c"', "sans-serif"],
        sans: ['"Noto Sans JP"', "sans-serif"],
        num: ['"Poppins"', '"Noto Sans JP"', "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15,94,156,.10)",
        card: "0 14px 40px rgba(15,94,156,.12)",
        float: "0 22px 55px rgba(15,94,156,.20)",
      },
      borderRadius: {
        xl2: "20px",
        xl3: "28px",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        bubble: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0" },
          "10%": { opacity: ".7" },
          "100%": { transform: "translateY(-160px) scale(1.4)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        bubble: "bubble 7s ease-in infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
