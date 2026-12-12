import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "375px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px",
        // Custom breakpoints for better device support
        mobile: "320px",
        "mobile-lg": "425px",
        tablet: "768px",
        "tablet-lg": "1024px",
        desktop: "1280px",
        "desktop-lg": "1440px",
        "desktop-xl": "1920px",
        // Orientation breakpoints
        landscape: { raw: "(orientation: landscape)" },
        portrait: { raw: "(orientation: portrait)" },
        // Height breakpoints
        "h-sm": { raw: "(max-height: 640px)" },
        "h-md": { raw: "(max-height: 768px)" },
        "h-lg": { raw: "(max-height: 1024px)" },
        // Touch device detection
        touch: { raw: "(hover: none) and (pointer: coarse)" },
        "no-touch": { raw: "(hover: hover) and (pointer: fine)" },
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.025em" }],
        sm: ["0.875rem", { lineHeight: "1.6", letterSpacing: "0.025em" }],
        base: ["1rem", { lineHeight: "1.7", letterSpacing: "0.025em" }],
        lg: ["1.125rem", { lineHeight: "1.7", letterSpacing: "0.025em" }],
        xl: ["1.25rem", { lineHeight: "1.7", letterSpacing: "0.025em" }],
        "2xl": ["1.5rem", { lineHeight: "1.6", letterSpacing: "0.025em" }],
        "3xl": ["1.875rem", { lineHeight: "1.5", letterSpacing: "0.025em" }],
        "4xl": ["2.25rem", { lineHeight: "1.4", letterSpacing: "0.025em" }],
        "5xl": ["3rem", { lineHeight: "1.3", letterSpacing: "0.025em" }],
        "6xl": ["3.75rem", { lineHeight: "1.2", letterSpacing: "0.025em" }],
        "7xl": ["4.5rem", { lineHeight: "1.1", letterSpacing: "0.025em" }],
        "8xl": ["6rem", { lineHeight: "1", letterSpacing: "0.025em" }],
        "9xl": ["8rem", { lineHeight: "1", letterSpacing: "0.025em" }],
        // Responsive font sizes
        "responsive-xs": ["clamp(0.75rem, 2vw, 0.875rem)", { lineHeight: "1.5" }],
        "responsive-sm": ["clamp(0.875rem, 2.5vw, 1rem)", { lineHeight: "1.6" }],
        "responsive-base": ["clamp(1rem, 3vw, 1.125rem)", { lineHeight: "1.7" }],
        "responsive-lg": ["clamp(1.125rem, 3.5vw, 1.25rem)", { lineHeight: "1.7" }],
        "responsive-xl": ["clamp(1.25rem, 4vw, 1.5rem)", { lineHeight: "1.6" }],
        "responsive-2xl": ["clamp(1.5rem, 5vw, 2rem)", { lineHeight: "1.5" }],
        "responsive-3xl": ["clamp(1.875rem, 6vw, 2.5rem)", { lineHeight: "1.4" }],
        "responsive-4xl": ["clamp(2.25rem, 7vw, 3rem)", { lineHeight: "1.3" }],
        "responsive-5xl": ["clamp(3rem, 8vw, 4rem)", { lineHeight: "1.2" }],
        "responsive-6xl": ["clamp(3.75rem, 10vw, 5rem)", { lineHeight: "1.1" }],
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
        // Responsive spacing
        "responsive-xs": "clamp(0.25rem, 1vw, 0.5rem)",
        "responsive-sm": "clamp(0.5rem, 2vw, 1rem)",
        "responsive-md": "clamp(1rem, 3vw, 1.5rem)",
        "responsive-lg": "clamp(1.5rem, 4vw, 2rem)",
        "responsive-xl": "clamp(2rem, 5vw, 3rem)",
        "responsive-2xl": "clamp(3rem, 6vw, 4rem)",
        "responsive-3xl": "clamp(4rem, 8vw, 6rem)",
        // Safe area spacing
        "safe-top": "env(safe-area-inset-top)",
        "safe-bottom": "env(safe-area-inset-bottom)",
        "safe-left": "env(safe-area-inset-left)",
        "safe-right": "env(safe-area-inset-right)",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#1e293b",
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "#0ea5e9",
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "#ef4444",
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        responsive: "clamp(0.5rem, 2vw, 1rem)",
        "responsive-lg": "clamp(0.75rem, 3vw, 1.5rem)",
        "responsive-xl": "clamp(1rem, 4vw, 2rem)",
      },
      animation: {
        fadeInUp: "fadeInUp 0.8s ease-out",
        fadeInLeft: "fadeInLeft 0.8s ease-out",
        fadeInRight: "fadeInRight 0.8s ease-out",
        "pulse-glow": "pulse-glow 2s infinite",
        "tech-pulse": "tech-pulse 3s infinite",
        "slide-in": "slide-in 0.6s ease-out",
        float: "float 3s ease-in-out infinite",
        "rotate-slow": "rotate-slow 20s linear infinite",
        "bounce-gentle": "bounce-gentle 2s ease-in-out infinite",
        "scale-pulse": "scale-pulse 2s ease-in-out infinite",
        "gradient-shift": "gradient-shift 3s ease infinite",
        // Mobile optimized animations
        "mobile-fade": "fadeInUp 0.5s ease-out",
        "mobile-slide": "slide-in 0.4s ease-out",
        "mobile-scale": "scale-pulse 1.5s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "tech-pattern":
          "linear-gradient(45deg, transparent 25%, rgba(14, 165, 233, 0.1) 25%, rgba(14, 165, 233, 0.1) 50%, transparent 50%, transparent 75%, rgba(14, 165, 233, 0.1) 75%)",
      },
      boxShadow: {
        tech: "0 0 20px rgba(14, 165, 233, 0.3)",
        "tech-lg": "0 0 40px rgba(14, 165, 233, 0.4)",
        glow: "0 0 30px rgba(239, 68, 68, 0.3)",
        "glow-lg": "0 0 50px rgba(239, 68, 68, 0.4)",
        // Mobile optimized shadows
        mobile: "0 2px 8px rgba(0, 0, 0, 0.1)",
        "mobile-lg": "0 4px 16px rgba(0, 0, 0, 0.15)",
      },
      aspectRatio: {
        auto: "auto",
        square: "1 / 1",
        video: "16 / 9",
        portrait: "3 / 4",
        landscape: "4 / 3",
        ultrawide: "21 / 9",
        mobile: "9 / 16",
      },
      maxWidth: {
        mobile: "320px",
        "mobile-lg": "425px",
        tablet: "768px",
        desktop: "1280px",
        "container-xs": "475px",
        "container-sm": "640px",
        "container-md": "768px",
        "container-lg": "1024px",
        "container-xl": "1280px",
        "container-2xl": "1536px",
      },
      minHeight: {
        "screen-mobile": "100vh",
        "screen-tablet": "100vh",
        "screen-desktop": "100vh",
        "safe-screen": "calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom))",
      },
      zIndex: {
        modal: "1000",
        dropdown: "1000",
        sticky: "1020",
        fixed: "1030",
        "modal-backdrop": "1040",
        offcanvas: "1050",
        popover: "1060",
        tooltip: "1070",
        toast: "1080",
      },
    },
  },
  plugins: [
    // Custom plugin for responsive utilities
    ({ addUtilities, theme }: any) => {
      const newUtilities = {
        // Touch-friendly sizing
        ".touch-target": {
          minHeight: "44px",
          minWidth: "44px",
        },
        ".touch-target-lg": {
          minHeight: "48px",
          minWidth: "48px",
        },
        // Safe area utilities
        ".pt-safe": {
          paddingTop: "env(safe-area-inset-top)",
        },
        ".pb-safe": {
          paddingBottom: "env(safe-area-inset-bottom)",
        },
        ".pl-safe": {
          paddingLeft: "env(safe-area-inset-left)",
        },
        ".pr-safe": {
          paddingRight: "env(safe-area-inset-right)",
        },
        ".p-safe": {
          padding:
            "env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",
        },
        // Responsive containers
        ".container-responsive": {
          width: "100%",
          paddingLeft: "clamp(1rem, 5vw, 2rem)",
          paddingRight: "clamp(1rem, 5vw, 2rem)",
          marginLeft: "auto",
          marginRight: "auto",
          maxWidth: "1280px",
        },
        // Mobile-first text sizing
        ".text-mobile-xs": {
          fontSize: "clamp(0.75rem, 3vw, 0.875rem)",
        },
        ".text-mobile-sm": {
          fontSize: "clamp(0.875rem, 3.5vw, 1rem)",
        },
        ".text-mobile-base": {
          fontSize: "clamp(1rem, 4vw, 1.125rem)",
        },
        ".text-mobile-lg": {
          fontSize: "clamp(1.125rem, 4.5vw, 1.25rem)",
        },
        ".text-mobile-xl": {
          fontSize: "clamp(1.25rem, 5vw, 1.5rem)",
        },
        ".text-mobile-2xl": {
          fontSize: "clamp(1.5rem, 6vw, 2rem)",
        },
        ".text-mobile-3xl": {
          fontSize: "clamp(1.875rem, 7vw, 2.5rem)",
        },
        ".text-mobile-4xl": {
          fontSize: "clamp(2.25rem, 8vw, 3rem)",
        },
        // Responsive spacing
        ".space-responsive": {
          gap: "clamp(1rem, 3vw, 2rem)",
        },
        ".p-responsive": {
          padding: "clamp(1rem, 4vw, 2rem)",
        },
        ".m-responsive": {
          margin: "clamp(0.5rem, 2vw, 1rem)",
        },
      }
      addUtilities(newUtilities)
    },
  ],
}

export default config
