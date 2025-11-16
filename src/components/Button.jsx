export function Button({ children, onClick, className = '' }) {


    return (
        <button
            onClick={onClick}
            className={`relative md:px-16 md:py-6 bg-transparent font-semibold text-xl transition-all duration-300 hover:scale-105 active:scale-95 ${className}`}
        >
            <span className="relative z-10 golden-text text-Montserrat">{children}</span>
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 236 79"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="paint0_linear_255_224" x1="5" y1="39.5" x2="230" y2="39.5" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#AE8625" />
                        <stop offset="0.247596" stopColor="#F7EF8A" />
                        <stop offset="0.495192" stopColor="#D2AE47" />
                        <stop offset="1" stopColor="#EDC967" />
                    </linearGradient>
                </defs>
                <path
                    d="M185.263 2C136.231 19.7121 106.043 19.274 48.4211 2C40.8265 21.5495 31.1927 29.635 5 39.5C33.4025 51.381 39.8143 60.3395 48.4211 77C104.964 61.0537 134.57 61.1955 185.263 77C193.801 57.3728 201.327 47.9101 230 39.5C206.387 31.8868 195.165 25.3398 185.263 2Z"
                    stroke="url(#paint0_linear_255_224)"
                    strokeWidth="3"
                    fill="transparent"
                    fillOpacity="0.95"
                />
            </svg>
        </button>
    );
}
