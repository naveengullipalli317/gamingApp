import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

const PopUpPage = ({ children, show, onClose, btnChildern }) => {
    const [isVisible, setIsVisible] = useState(false);
    const { strings } = useOutletContext();

    useEffect(() => {
        if (show) {
            setTimeout(() => setIsVisible(true), 20);
        } else {
            setIsVisible(false);
        }
    }, [show]);

    return (
        <Popup
            open={show}
            onClose={onClose}
            closeOnDocumentClick
            modal
            contentStyle={{
                background: "transparent",
                border: "none",
                padding: 0,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
            overlayStyle={{
                backdropFilter: "blur(2px)",
                transition: "background 0.6s ease, backdrop-filter 0.6s ease",
                zIndex: 9999,
                overflow: "hidden",
            }}
        >
            <div
                className={`relative border border-white w-full rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-4"}`}
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover brightness-90"
                >
                    <source src="/starBg.mp4" type="video/mp4" />
                </video>

                {/* Scrollable content area */}
                <div className="relative z-10 p-5 text-white overflow-y-auto max-h-[70vh] pb-24 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                    {children}
                </div>

                {/* Fixed bottom buttons */}
                <div className="absolute bottom-0 left-0 w-full z-20 bg-black/50 backdrop-blur-md p-4 flex justify-end gap-2 border-t border-white/20">
                    {btnChildern}
                    <button
                        onClick={onClose}
                        className="bg-white/15 hover:bg-white/25 transition duration-300 text-sm px-4 py-2 rounded-md"
                    >
                        {strings?.close}
                    </button>
                </div>
            </div>
        </Popup>
    );
};

export default PopUpPage;
