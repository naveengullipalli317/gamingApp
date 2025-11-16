/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
       fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        primary: "#425b7d",
        white: "#ffffff",
        main: "#425B7D",
        highlight: "#8DB9E0",
        // Base colors
        base_bg: "#F8F9FB",
        transparent: "transparent",
        current: "currentColor",
        inherit: "inherit",

        // Client-compatible color system
        label: "var(--label-text)",
        theme: {
          40: "#f8fafc",
          50: "#f4f6f9",
          100: "#e9edf3",
          200: "#c9d3e0",
          300: "#a9b9cd",
          400: "#6f87a6",
          500: "#425B7D", // base
          600: "#3b5170",
          700: "#32445d",
          800: "#29384a",
          900: "#1f2a38",
        },
        gold: {
          400: "#EDC967",
          500: "#D2AE47",
          600: "#AE8625",
          700: "#F7EF8A",
        },
        primary: {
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
        },
        secondary: {
          50: "#fdf4ff",
          100: "#fae8ff",
          200: "#f5d0fe",
          300: "#f0abfc",
          400: "#e879f9",
          500: "#d946ef",
          600: "#c026d3",
          700: "#a21caf",
          800: "#86198f",
          900: "#701a75",
        },
        accent: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        success: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        error: {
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
        },

        // Semantic color system (keeping existing)
        brand: {
          // Primary brand colors
          primary: {
            50: "#f0f9ff", // brand-primary-50
            100: "#e0f2fe", // brand-primary-100
            200: "#bae6fd", // brand-primary-200
            300: "#7dd3fc", // brand-primary-300
            400: "#38bdf8", // brand-primary-400
            500: "#0ea5e9", // brand-primary-500 (main)
            600: "#0284c7", // brand-primary-600 (hover)
            700: "#0369a1", // brand-primary-700 (active)
            800: "#075985", // brand-primary-800
            900: "#0c4a6e", // brand-primary-900
          },
          // Secondary brand colors
          secondary: {
            50: "#fdf4ff", // brand-secondary-50
            100: "#fae8ff", // brand-secondary-100
            200: "#f5d0fe", // brand-secondary-200
            300: "#f0abfc", // brand-secondary-300
            400: "#e879f9", // brand-secondary-400
            500: "#d946ef", // brand-secondary-500 (main)
            600: "#c026d3", // brand-secondary-600 (hover)
            700: "#a21caf", // brand-secondary-700 (active)
            800: "#86198f", // brand-secondary-800
            900: "#701a75", // brand-secondary-900
          },
          // Accent colors
          accent: {
            50: "#f0fdfa", // brand-accent-50
            100: "#ccfbf1", // brand-accent-100
            200: "#99f6e4", // brand-accent-200
            300: "#5eead4", // brand-accent-300
            400: "#2dd4bf", // brand-accent-400
            500: "#14b8a6", // brand-accent-500 (main)
            600: "#0d9488", // brand-accent-600 (hover)
            700: "#0f766e", // brand-accent-700 (active)
            800: "#115e59", // brand-accent-800
            900: "#134e4a", // brand-accent-900
          },
        },

        // Surface colors - nested structure for v3
        surface: {
          // Background surfaces
          background: {
            primary: "#ffffff", // surface-bg-primary
            secondary: "#fafafa", // surface-bg-secondary
            tertiary: "#f5f5f5", // surface-bg-tertiary
            elevated: "#ffffff", // surface-bg-elevated
            overlay: "rgba(0, 0, 0, 0.5)", // surface-bg-overlay
          },
          // Card surfaces
          card: {
            primary: "#ffffff", // surface-card-primary
            secondary: "#fafafa", // surface-card-secondary
            elevated: "#ffffff", // surface-card-elevated
            hover: "#f5f5f5", // surface-card-hover
          },
          // Interactive surfaces
          interactive: {
            primary: "#0284c7", // surface-interactive-primary
            secondary: "#f5f5f5", // surface-interactive-secondary
            hover: "#0369a1", // surface-interactive-hover
            active: "#075985", // surface-interactive-active
            disabled: "#d4d4d4", // surface-interactive-disabled
          },
        },

        // Text colors - nested structure for v3
        text: {
          primary: "#425b7d", // text-primary
          secondary: "#525252", // text-secondary
          tertiary: "#737373", // text-tertiary
          quaternary: "#2A354B", // text-quaternary

          interactive: {
            primary: "#0284c7", // text-interactive-primary
            hover: "#0369a1", // text-interactive-hover
            active: "#075985", // text-interactive-active
            disabled: "#a3a3a3", // text-interactive-disabled
          },
          success: "#16a34a", // text-success
          warning: "#d97706", // text-warning
          error: "#dc2626", // text-error
          info: "#0284c7", // text-info
        },

        // Border colors - nested structure for v3
        border: {
          primary: "#e5e5e5", // border-primary
          secondary: "#8DB9E0", // border-secondary
          tertiary: "#a3a3a3", // border-tertiary
          interactive: "#0284c7", // border-interactive
          focus: "#0ea5e9", // border-focus
          error: "#dc2626", // border-error
          success: "#16a34a", // border-success
          warning: "#d97706", // border-warning
        },

        // Status colors
        status: {
          success: {
            50: "#f0fdf4",
            100: "#dcfce7",
            500: "#22c55e",
            600: "#16a34a",
            700: "#15803d",
          },
          warning: {
            50: "#fffbeb",
            100: "#fef3c7",
            500: "#f59e0b",
            600: "#d97706",
            700: "#b45309",
          },
          error: {
            50: "#fef2f2",
            100: "#fee2e2",
            500: "#ef4444",
            600: "#dc2626",
            700: "#b91c1c",
          },
          info: {
            50: "#f0f9ff",
            100: "#e0f2fe",
            500: "#0ea5e9",
            600: "#0284c7",
            700: "#0369a1",
          },
        },

        // Neutral grayscale
        neutral: {
          0: "#ffffff",
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
          950: "#0a0a0a",
        },

        // Legacy support (for backward compatibility)
        primary: {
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
        },
        secondary: {
          50: "#fdf4ff",
          100: "#fae8ff",
          200: "#f5d0fe",
          300: "#f0abfc",
          400: "#e879f9",
          500: "#d946ef",
          600: "#c026d3",
          700: "#a21caf",
          800: "#86198f",
          900: "#701a75",
        },
        accent: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        success: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        error: {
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
        },

        // Semantic color system (keeping existing)
        brand: {
          // Primary brand colors
          primary: {
            50: "#f0f9ff", // brand-primary-50
            100: "#e0f2fe", // brand-primary-100
            200: "#bae6fd", // brand-primary-200
            300: "#7dd3fc", // brand-primary-300
            400: "#38bdf8", // brand-primary-400
            500: "#0ea5e9", // brand-primary-500 (main)
            600: "#0284c7", // brand-primary-600 (hover)
            700: "#0369a1", // brand-primary-700 (active)
            800: "#075985", // brand-primary-800
            900: "#425B7D", // brand-primary-900
          },
          // Secondary brand colors
          secondary: {
            50: "#fdf4ff", // brand-secondary-50
            100: "#fae8ff", // brand-secondary-100
            200: "#f5d0fe", // brand-secondary-200
            300: "#f0abfc", // brand-secondary-300
            400: "#e879f9", // brand-secondary-400
            500: "#d946ef", // brand-secondary-500 (main)
            600: "#c026d3", // brand-secondary-600 (hover)
            700: "#a21caf", // brand-secondary-700 (active)
            800: "#86198f", // brand-secondary-800
            900: "#701a75", // brand-secondary-900
          },
          // Accent colors
          accent: {
            50: "#f0fdfa", // brand-accent-50
            100: "#ccfbf1", // brand-accent-100
            200: "#99f6e4", // brand-accent-200
            300: "#5eead4", // brand-accent-300
            400: "#2dd4bf", // brand-accent-400
            500: "#14b8a6", // brand-accent-500 (main)
            600: "#0d9488", // brand-accent-600 (hover)
            700: "#0f766e", // brand-accent-700 (active)
            800: "#115e59", // brand-accent-800
            900: "#134e4a", // brand-accent-900
          },
        },

        // Surface colors - nested structure for v3
        surface: {
          // Background surfaces
          background: {
            primary: "#ffffff", // surface-bg-primary
            secondary: "#fafafa", // surface-bg-secondary
            tertiary: "#f5f5f5", // surface-bg-tertiary
            elevated: "#ffffff", // surface-bg-elevated
            overlay: "rgba(0, 0, 0, 0.5)", // surface-bg-overlay
          },
          // Card surfaces
          card: {
            primary: "#ffffff", // surface-card-primary
            secondary: "#fafafa", // surface-card-secondary
            elevated: "#ffffff", // surface-card-elevated
            hover: "#f5f5f5", // surface-card-hover
          },
          // Interactive surfaces
          interactive: {
            primary: "#0284c7", // surface-interactive-primary
            secondary: "#f5f5f5", // surface-interactive-secondary
            hover: "#0369a1", // surface-interactive-hover
            active: "#075985", // surface-interactive-active
            disabled: "#d4d4d4", // surface-interactive-disabled
          },
        },

        // Text colors - nested structure for v3
        text: {
          primary: "#425b7d", // text-primary
          secondary: "#525252", // text-secondary
          tertiary: "#737373", // text-tertiary
          quaternary: "#a3a3a3", // text-quaternary

          interactive: {
            primary: "#0284c7", // text-interactive-primary
            hover: "#0369a1", // text-interactive-hover
            active: "#075985", // text-interactive-active
            disabled: "#a3a3a3", // text-interactive-disabled
          },

          success: "#16a34a", // text-success
          warning: "#d97706", // text-warning
          error: "#dc2626", // text-error
          info: "#0284c7", // text-info
        },

        // Border colors - nested structure for v3
        border: {
          primary: "#e5e5e5", // border-primary
          secondary: "#d4d4d4", // border-secondary
          tertiary: "#a3a3a3", // border-tertiary
          interactive: "#0284c7", // border-interactive
          focus: "#0ea5e9", // border-focus
          error: "#dc2626", // border-error
          success: "#16a34a", // border-success
          warning: "#d97706", // border-warning
        },

        // Status colors
        status: {
          success: {
            50: "#f0fdf4",
            100: "#dcfce7",
            500: "#22c55e",
            600: "#16a34a",
            700: "#15803d",
          },
          warning: {
            50: "#fffbeb",
            100: "#fef3c7",
            500: "#f59e0b",
            600: "#d97706",
            700: "#b45309",
          },
          error: {
            50: "#fef2f2",
            100: "#fee2e2",
            500: "#ef4444",
            600: "#dc2626",
            700: "#b91c1c",
          },
          info: {
            50: "#f0f9ff",
            100: "#e0f2fe",
            500: "#0ea5e9",
            600: "#0284c7",
            700: "#0369a1",
          },
        },

        // Neutral grayscale
        neutral: {
          0: "#ffffff",
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
          950: "#0a0a0a",
        },

        // Legacy support (for backward compatibility)
        primary: {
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
        },
        secondary: {
          50: "#fdf4ff",
          100: "#fae8ff",
          200: "#f5d0fe",
          300: "#f0abfc",
          400: "#e879f9",
          500: "#d946ef",
          600: "#c026d3",
          700: "#a21caf",
          800: "#86198f",
          900: "#701a75",
        },
        accent: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        success: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        error: {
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
        },
      },
      backgroundImage: {
        "yellow-gradient": "linear-gradient(90deg, theme('colors.yellow.600'), theme('colors.yellow.700'), theme('colors.yellow.500'), theme('colors.yellow.400'))",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        display: ["Poppins", "system-ui", "sans-serif"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1" }],
        "6xl": ["3.75rem", { lineHeight: "1" }],
        "7xl": ["4.5rem", { lineHeight: "1" }],
        "8xl": ["6rem", { lineHeight: "1" }],
        "9xl": ["8rem", { lineHeight: "1" }],
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        128: "32rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "fade-out": "fadeOut 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "slide-left": "slideLeft 0.3s ease-out",
        "slide-right": "slideRight 0.3s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "scale-out": "scaleOut 0.2s ease-out",
        "bounce-in": "bounceIn 0.6s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shrink-width": "shrinkWidth 5s linear forwards",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        shimmer: "shimmer 2.5s linear infinite",
        gradient: "gradient 15s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeOut: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        slideUp: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideLeft: {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideRight: {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        scaleOut: {
          "0%": { transform: "scale(1)", opacity: "1" },
          "100%": { transform: "scale(0.9)", opacity: "0" },
        },
        bounceIn: {
          "0%": { transform: "scale(0.3)", opacity: "0" },
          "50%": { transform: "scale(1.05)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shrinkWidth: {
          "0%": { width: "100%" },
          "100%": { width: "0%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": {
            boxShadow: "0 0 5px #0ea5e9, 0 0 10px #0ea5e9, 0 0 15px #0ea5e9",
          },
          "100%": {
            boxShadow: "0 0 10px #0ea5e9, 0 0 20px #0ea5e9, 0 0 30px #0ea5e9",
          },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glow: "0 0 20px rgba(14, 165, 233, 0.3)",
        "glow-lg": "0 0 40px rgba(14, 165, 233, 0.4)",
        "inner-glow": "inset 0 0 20px rgba(14, 165, 233, 0.2)",
        neon: "0 0 5px #0ea5e9, 0 0 10px #0ea5e9, 0 0 15px #0ea5e9",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-futuristic":
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "gradient-cyber":
          "linear-gradient(45deg, #0ea5e9 0%, #d946ef 50%, #14b8a6 100%)",
        "gradient-shimmer":
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
      },
      screens: {
        xs: "475px",
        "3xl": "1600px",
        "4xl": "1920px",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
    // Login-specific utilities
    function ({ addUtilities, addComponents, theme }) {
      // Login-specific components
      addComponents({
        ".login-wrapper": {
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#fafafa",
        },
        ".login_frame": {
          backgroundColor: "#ffffff",
          padding: "2rem",
          borderRadius: "0.5rem",
          boxShadow:
            "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          border: "1px solid #e5e5e5",
        },
        ".hd-type1": {
          fontSize: "1.875rem",
          fontWeight: "700",
          color: "#171717",
          lineHeight: "1.2",
          marginBottom: "1rem",
        },
        ".lgn_btn_green": {
          backgroundColor: "#22c55e",
          color: "#ffffff",
          fontWeight: "600",
          fontSize: "1rem",
          padding: "0.75rem 1.5rem",
          borderRadius: "0.5rem",
          border: "none",
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
          textAlign: "center",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "48px",
          width: "100%",
          "&:hover": {
            backgroundColor: "#16a34a",
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(34, 197, 94, 0.3)",
          },
          "&:active": {
            backgroundColor: "#15803d",
            transform: "translateY(0)",
            boxShadow: "0 2px 4px rgba(34, 197, 94, 0.2)",
          },
          "&:focus": {
            outline: "none",
            boxShadow: "0 0 0 3px rgba(34, 197, 94, 0.3)",
          },
          "&:disabled": {
            backgroundColor: "#d4d4d4",
            color: "#a3a3a3",
            cursor: "not-allowed",
            transform: "none",
            boxShadow: "none",
          },
        },
        ".forgot_link": {
          color: "#3b82f6",
          textDecoration: "none",
          fontSize: "0.875rem",
          fontWeight: "500",
          "&:hover": {
            textDecoration: "underline",
            color: "#2563eb",
          },
        },
        ".highlight_text": {
          backgroundColor: "#dbeafe",
          padding: "0.75rem",
          borderRadius: "0.5rem",
          border: "1px solid #bfdbfe",
          fontSize: "0.75rem",
          color: "#1e40af",
          marginBottom: "0",
        },
        ".text-label": {
          color: "#6b7280",
          fontSize: "0.875rem",
          fontWeight: "500",
        },
        // Form Components
        ".form-control": {
          position: "relative",
        },
        ".form-input": {
          color: "#171717",
          fontWeight: "400",
          fontSize: "1rem",
          borderRadius: "0.5rem",
          border: "1px solid #d1d5db",
          width: "100%",
          paddingTop: "1rem",
          paddingBottom: "1rem",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          backgroundColor: "#ffffff",
          position: "relative",
          zIndex: "10",
          transition: "all 0.3s ease",
          "&::placeholder": {
            color: "transparent",
          },
          "&:focus": {
            outline: "none",
            borderColor: "#3b82f6",
            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
          },
          "&:hover": {
            borderColor: "#9ca3af",
          },
          "&:focus + .form-label, &:not(:placeholder-shown) + .form-label": {
            transform: "translateY(-1.25rem) scale(0.875)",
            color: "#3b82f6",
          },
        },
        // Password field specific
        ".password-field": {
          position: "relative",
        },
        ".password-toggle": {
          position: "absolute",
          right: "1rem",
          top: "50%",
          transform: "translateY(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#6b7280",
          zIndex: "20",
          padding: "0.25rem",
          "&:hover": {
            color: "#374151",
          },
        },
        // Checkbox styles
        ".form-checkbox": {
          appearance: "none",
          width: "1rem",
          height: "1rem",
          border: "2px solid #d1d5db",
          borderRadius: "0.25rem",
          backgroundColor: "#ffffff",
          cursor: "pointer",
          position: "relative",
          transition: "all 0.2s ease",
          "&:checked": {
            backgroundColor: "#425B7D",
            borderColor: "#3b5170",
          },
          "&:checked::after": {
            content: '""',
            position: "absolute",
            left: "2px",
            top: "-1px",
            width: "6px",
            height: "10px",
            border: "solid white",
            borderWidth: "0 2px 2px 0",
            transform: "rotate(45deg)",
          },
          "&:hover": {
            borderColor: "#3b82f6",
          },
        },
        ".checkbox-label": {
          color: "#374151",
          fontSize: "0.875rem",
          fontWeight: "400",
          marginLeft: "0.5rem",
          cursor: "pointer",
        },
      });

      // Login-specific utilities
      addUtilities({
        ".field-default": {
          transition: "all 0.3s ease",
        },
        ".field-error": {
          animation: "shake 0.5s ease-in-out",
        },
        ".field-success": {
          animation: "success-pulse 0.3s ease-in-out",
        },
      });
    },
    // RTL plugin
    function ({ addUtilities, addVariant }) {
      // RTL utilities
      addUtilities({
        ".rtl": {
          direction: "rtl",
        },
        ".ltr": {
          direction: "ltr",
        },
        // RTL-specific spacing utilities
        ".rtl\\:ml-auto": {
          "margin-left": "auto",
        },
        ".rtl\\:mr-auto": {
          "margin-right": "auto",
        },
        ".rtl\\:pl-0": {
          "padding-left": "0",
        },
        ".rtl\\:pr-0": {
          "padding-right": "0",
        },
        // RTL text alignment
        ".rtl\\:text-right": {
          "text-align": "right",
        },
        ".rtl\\:text-left": {
          "text-align": "left",
        },
        // RTL flexbox utilities
        ".rtl\\:flex-row-reverse": {
          "flex-direction": "row-reverse",
        },
        ".rtl\\:justify-start": {
          "justify-content": "flex-start",
        },
        ".rtl\\:justify-end": {
          "justify-content": "flex-end",
        },
        // RTL border utilities
        ".rtl\\:border-r": {
          "border-right-width": "1px",
        },
        ".rtl\\:border-l": {
          "border-left-width": "1px",
        },
        ".rtl\\:border-r-0": {
          "border-right-width": "0",
        },
        ".rtl\\:border-l-0": {
          "border-left-width": "0",
        },
        // RTL transform utilities
        ".rtl\\:scale-x-[-1]": {
          transform: "scaleX(-1)",
        },
        ".rtl\\:rotate-180": {
          transform: "rotate(180deg)",
        },
      });

      // RTL variant for responsive design
      addVariant("rtl", 'html[dir="rtl"] &');
      addVariant("ltr", 'html[dir="ltr"] &');
    },
  ],
};
