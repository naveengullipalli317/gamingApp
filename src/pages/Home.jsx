import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { Button } from '../components/Button';
import PopUpPage from '../components/Popup';
import ImprintEN from '../components/Imprint_en';
import ImprintDE from '../components/Imprint_de';
import PrivacyPolicyEN from '../components/PrivacyPolicy_en';
import Donations from '../components/Donations_en';
import Newsletter from '../components/Newsletter_en';
import Contact from '../components/Contact_en';
import PrivacyPolicyDE from '../components/PrivacyPolicy_de';
import TermsServiceEN from '../components/TermsService_en';
import TermsServiceDE from '../components/TermsService_de';
import DonationsEN from '../components/Donations_en';
import DonationsDE from '../components/Donations_de';
import NewsletterEN from '../components/Newsletter_en';
import NewsletterDE from '../components/Newsletter_de';
import ContactDE from '../components/Contact_de';
import ContactEN from '../components/Contact_en';

const Home = () => {
    const { strings } = useOutletContext();
    const [spinner, setSpinner] = useState(true);
    const [popUp, setPopUp] = useState({ show: false, type: null })
    const [email, setEmail] = useState('')

    const handelSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            alert('Subscribed successfully')
        } else {
            alert('Email is required')
        }
    }

    const handelClose = () => {
        setPopUp({ show: false, type: null })
    }

    const handelDbclick = (pdfNumber) => {
        const fileName = `${pdfNumber}${strings.language}.pdf`;
        const filePath = `/${fileName}`; // assuming the PDFs are in your public folder

        const link = document.createElement("a");
        link.href = filePath;
        link.download = fileName; // forces download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handelModalContent = () => {
        if (typeof popUp?.type === "number") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}
                    btnChildern={<button className='bg-white/30 hover:bg-white/15 transition duration-300 text-sm px-4 py-2 rounded-md'><a target='_blank' href={`/${popUp?.type}${strings.language}.pdf`}>{strings?.readMore}</a></button>}
                >
                    <div>
                        <h1 className='text-lg shadow-lg'>{strings?.textForGridElements[popUp?.type - 1].label}</h1>
                        <p className='text-sm mb-2'>{strings?.textForGridElements[popUp?.type - 1].description}</p>
                    </div>
                </PopUpPage>
            )
        }
        else if (popUp?.type === "donate") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 justify-center items-center text-center">
                        {[
                            // Crypto / payment QRs
                            { src: "/QR_Bitcoin.jpeg", label: "Bitcoin", wallet: "bc1q5js56g3tp5cs77pxnam3tlwytqftrht38gfwgn", isCrypto: true },
                            { src: "/QR_Ethereum.jpeg", label: "Ethereum", wallet: "0x37f869d30dE3B465B0B74FCF9547108E5a0263ea", isCrypto: true },
                            { src: "/QR_XRP.jpeg", label: "XRP", wallet: "rQnyieJWhNxAFnLnGNxRQYwqYwpZJVZNK2", isCrypto: true },
                            { src: "/QR_Solana.jpeg", label: "Solana", wallet: "2sviY6qFQdTkfuLDmtbNGD5vHWcXZiXzinJiMbzLCHCX", isCrypto: true },
                            // Social / Payment QRs
                            { src: `/QR_Instagram${strings.language}.png`, label: "Instagram", wallet: strings.insta, isCrypto: false },
                            { src: "/QR_Patreon.png", label: "Patreon", wallet: strings.patreon, isCrypto: false },
                            { src: "/QR_Paypal.png", label: "Paypal", wallet: strings.paypal, isCrypto: false },
                            { src: "/QR_Stripe.png", label: "Stripe", wallet: strings.stripe, isCrypto: false },
                            { src: `/QR_TikTok${strings.language}.png`, label: "TikTok", wallet: strings.tiktok, isCrypto: false },
                        ].map((coin, index) => (
                            <div key={index} className="flex flex-col items-center justify-center gap-2">
                                <img
                                    src={coin.src}
                                    alt={coin.label}
                                    className="cursor-pointer w-[120px] h-[120px] hover:scale-105 transition-all duration-300"
                                    onClick={() => {
                                        if (coin.isCrypto) {
                                            navigator.clipboard.writeText(coin.wallet);
                                            const el = document.getElementById(`copied-${index}`);
                                            el.style.opacity = 1;
                                            setTimeout(() => (el.style.opacity = 0), 1200);
                                        } else {
                                            window.open(coin.wallet, "_blank");
                                        }
                                    }}
                                />
                                <p className="text-xs text-[#CFFFFF] opacity-70">{coin.label}</p>

                                {coin.isCrypto ? (
                                    <p
                                        onClick={() => {
                                            navigator.clipboard.writeText(coin.wallet);
                                            const el = document.getElementById(`copied-${index}`);
                                            el.style.opacity = 1;
                                            setTimeout(() => (el.style.opacity = 0), 1200);
                                        }}
                                        className="text-[11px] truncate px-3 text-[#A9F7F7] cursor-pointer select-all hover:text-white transition-all break-all w-[160px]"
                                    >
                                        {coin.wallet}
                                    </p>
                                ) : (
                                    <a
                                        href={coin.wallet}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[11px] truncate px-3 text-[#A9F7F7] hover:text-white transition-all break-all w-[160px]"
                                    >
                                        {coin.wallet}
                                    </a>
                                )}

                                <span
                                    id={`copied-${index}`}
                                    className="text-green-400 text-xs opacity-0 transition-opacity duration-300"
                                >
                                    Copied!
                                </span>
                            </div>
                        ))}
                    </div>
                </PopUpPage>
            )
        }
        else if (popUp?.type === "imprint") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}>
                    {strings?.language === '_en' ?
                        <ImprintEN /> : <ImprintDE />
                    }
                </PopUpPage>
            )
        }
        else if (popUp?.type === "privacy") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}>
                    {strings?.language === '_en' ?
                        <PrivacyPolicyEN /> :
                        <PrivacyPolicyDE />
                    }
                </PopUpPage>
            )
        }
        else if (popUp?.type === "terms") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}>
                    {strings?.language === '_en' ?
                        <TermsServiceEN /> :
                        <TermsServiceDE />
                    }
                </PopUpPage>
            )
        }
        else if (popUp?.type === "vat") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}>
                    {strings?.language === '_en' ?
                        <DonationsEN /> :
                        <DonationsDE />
                    }
                </PopUpPage>
            )
        }
        else if (popUp?.type === "newsLetter") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}>
                    {strings?.language === '_en' ?
                        <NewsletterEN /> :
                        <NewsletterDE />
                    }
                </PopUpPage>
            )
        }
        else if (popUp?.type === "contact") {
            return (
                <PopUpPage show={popUp?.show} onClose={handelClose}>
                    {strings?.language === '_en' ?
                        <ContactEN /> :
                        <ContactDE />
                    }
                </PopUpPage>
            )
        }
    }

    const handleClickWithDouble = (singleClick, doubleClick) => {
        if (clickTimeout) {
            clearTimeout(clickTimeout);
            clickTimeout = null;
            doubleClick(); // double click detected
        } else {
            clickTimeout = setTimeout(() => {
                singleClick(); // single click detected
                clickTimeout = null;
            }, 250); // 250ms delay to check if double click follows
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setSpinner(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <Spinner show={spinner}>
            <div>
                <div className='md:pt-10 pt-24 text-center'>
                    <span className='main-title'>{strings?.title?.label}</span>
                    <p className="subtitle uppercase md:text-4xl">{strings?.title?.subTitle1}</p>
                </div>
                <div className='text-center px-10'>
                    <p className="subtitle md:text-xl leading-relaxed text-center">
                        {strings?.title?.description}
                    </p>
                </div>
            </div>
            <section className="relative overflow-x-hidden">
                <video
                    autoPlay
                    muted
                    loop
                    onEnded={(e) => e.target.play()}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                >
                    <source src="/home1.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black bg-opacity-10 z-5"></div>

                {/* Content */}
                <div className="relative z-10">
                    <div className='md:mt-10 mt-32 h-screen'>
                        <div className='flex justify-around mx-[12%] px-[3%] md:mt-64 mt-60 flex-nowrap'>
                            <div className='mt-28'>
                                <img onDoubleClick={() => handelDbclick(2)} onClick={() => setPopUp({ show: true, type: 2 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={91.2} src="/2.png" alt="book image" />
                            </div>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 1 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={91.2} src="/1.png" alt="book image" />
                            </div>
                            <div className='mt-20'>
                                <img onClick={() => setPopUp({ show: true, type: 7 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={190.8} width={123.2} src="/7.png" alt="book image" />
                            </div>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 4 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={91.2} src="/4.png" alt="book image" />
                            </div>
                            <div className='mt-28'>
                                <img onClick={() => setPopUp({ show: true, type: 5 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={91.2} src="/5.png" alt="book image" />
                            </div>
                        </div>

                        {/* Bottom row of images with button */}
                        <div className='flex justify-center md:justify-around mx-[19%] px-[4%] flex-nowrap'>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 3 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={92.2} src="/3.png" alt="book image" />
                            </div>
                            <div className='md:hidden block mx-5'></div>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 6 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={92.2} src="/6.png" alt="book image" />
                            </div>
                        </div>
                        <div className='flex text-xl items-center justify-center mt-20'>
                            {strings?.explore}
                        </div>
                    </div>
                </div>
            </section>

            <section className='md:mx-18 mt-10 mx-5'>
                <div className='text-center mb-5'>
                    <span className='main-title !text-5xl'>{strings?.home_middle?.label}</span>
                </div>
                <div className="md:px-10">
                    <p className="subtitle text-xl">
                        {strings?.home_middle?.description}
                    </p>
                </div>
            </section>

            <section
                className="relative md:bg-[url('/blackDesignFrame.png')] bg-[url('/donation_frame_mobile.png')] bg-cover bg-center bg-no-repeat
                                flex flex-col justify-center items-center
                                min-h-[100vh] md:min-h-screen overflow-hidden px-4 md:px-0">
                <div className="relative z-10 md:w-full w-[50%] max-w-[90%] md:max-w-[70%] text-center flex flex-col items-center justify-center md:gap-2 py-10 md:py-0">

                    {/* Title */}
                    <h2 className="main-title text-xl md:text-3xl leading-tight">
                        {strings?.donation?.label}
                    </h2>

                    {/* Description */}
                    <p className="font-montserrat text-[#CFFFFF] text-xs sm:text-sm md:text-base leading-relaxed md:leading-[22.81px] max-w-[85%] mx-auto">
                        {strings?.donation?.description}
                    </p>

                    {/* Logos */}
                    <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 mt-2 md:mt-4">
                        <img src="/Logo_Crypto.png" className="w-12 h-12 md:w-[70px]" alt="crypto" />
                        <img src="/Logo_Instagram.png" className="w-12 h-12 md:w-[70px]" alt="instagram" />
                        <img src="/Logo_Patreon.png" className="w-12 h-12 md:w-[70px]" alt="patreon" />
                        <img src="/Logo_Paypal.png" className="w-12 h-12 md:w-[70px]" alt="paypal" />
                        <img src="/Logo_Stripe.png" className="w-12 h-12 md:w-[70px]" alt="stripe" />
                        <img src="/Logo_TikTok.png" className="w-12 h-12 md:w-[70px]" alt="tiktok" />
                    </div>

                    {/* Button */}
                    <div className="mt-6 md:mt-8">
                        <Button onClick={() => setPopUp({ show: true, type: "donate" })}>
                            {strings?.donate}
                        </Button>
                    </div>
                </div>

                {/* Optional dim overlay for readability */}
                <div className="absolute inset-0 bg-black/20 md:bg-transparent"></div>
            </section>


            <section className="relative">
                <video
                    autoPlay
                    muted
                    loop
                    onEnded={(e) => e.target.play()}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                >
                    <source src="/home2.mp4" type="video/mp4" />
                </video>

                {/* Content */}
                <div className="relative z-10">
                    <div className='md:mt-20 mt-10'>
                        <div className='text-center'>
                            <span className='main-title'>{strings?.title2?.label}</span>
                        </div>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className='flex gap-2 justify-center mt-5 px-10'>
                                <input onChange={(e) => setEmail(e.target.value)} type="email" required placeholder={strings?.inputPlaceholder} className='bg-black rounded-xl focus:border-white focus:border-x-2' />
                                <button
                                    onClick={(e) => handelSubscribe(e)}
                                    className="bg-white/10 hover:bg-white/15 transition duration-300 text-sm px-4 py-2 rounded-md"
                                >{strings?.subscribe}</button>
                            </div>
                        </form>
                    </div>

                    <div className='md:mt-10 mt-32 h-screen'>
                        <div className='flex justify-around mx-[12%] px-[3%]flex-nowrap'>
                            <div className='mt-28'>
                                <img onDoubleClick={() => handelDbclick(9)} onClick={() => setPopUp({ show: true, type: 9 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={95.2} src="/9.png" alt="book image" />
                            </div>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 8 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={95.2} src="/8.png" alt="book image" />
                            </div>
                            <div className='mt-20'>
                                <img onClick={() => setPopUp({ show: true, type: 14 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={200.8} width={140.2} src="/14.png" alt="book image" />
                            </div>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 11 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={95.2} src="/11.png" alt="book image" />
                            </div>
                            <div className='mt-28'>
                                <img onClick={() => setPopUp({ show: true, type: 12 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={95.2} src="/12.png" alt="book image" />
                            </div>
                        </div>

                        {/* Bottom row of images with button */}
                        <div className='flex justify-center md:justify-around mx-[19%] px-[4%] flex-nowrap'>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 10 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={99.2} src="/10.png" alt="book image" />
                            </div>
                            <div className='md:hidden block mx-5'></div>
                            <div>
                                <img onClick={() => setPopUp({ show: true, type: 13 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={142.8} width={99.2} src="/13.png" alt="book image" />
                            </div>
                        </div>
                        <div className='flex text-xl items-center justify-center mt-28'>
                            {strings?.explore}
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative md:bg-[url('/blackPlaneFrame.png')] bg-[url('/legal_frame_mobile.png')] bg-cover bg-center bg-no-repeat flex justify-center items-center min-h-[100vh] md:min-h-screen overflow-hidden">
                <div className="md:w-full max-w-6xl w-[80%] text-white px-6 md:px-12 py-10 md:py-16">
                    <div className='flex flex-col gap-1 items-center'>
                        <div className='flex items-center'>
                            <img src="/footerLogo.svg" width={40} height={40} alt="footerLogo" />
                            <span className='footer-title'>{strings?.title?.label}</span>
                        </div>
                        <div className='text-center'>
                            © The Unveiled Trivium — Alle Inhalte unter <a href='https://creativecommons.org/licenses/by-nc-nd/4.0/' target="_blank" className='border-b border-white mb-1 cursor-pointer'>CC BY-NC-ND 4.0</a>
                            {" "} Daniel Heyde / Berlin - <a href="mailto:thesource@theunveiledtrivium.com" className='border-b border-white cursor-pointer mb-1'>thesource@theunveiledtrivium.com</a>
                        </div>
                    </div>
                    <div className="md:px-5 mt-5 px-12 grid md:grid-cols-3 grid-cols-1 place-items-center items-center">
                        <div className='flex flex-col md:mb-1 pb-10 gap-2'>
                            <u onClick={() => setPopUp({ show: true, type: "imprint" })} className='cursor-pointer'>{strings?.imprint}</u>
                            <u onClick={() => setPopUp({ show: true, type: "privacy" })} className='cursor-pointer'>{strings?.privacy}</u>
                        </div>
                        <div className='flex flex-col md:mb-1 pb-10 gap-2'>
                            <u onClick={() => setPopUp({ show: true, type: "terms" })} className='cursor-pointer'>{strings?.terms}</u>
                            <u onClick={() => setPopUp({ show: true, type: "vat" })} className='cursor-pointer'>{strings?.vat}</u>
                        </div>
                        <div className='flex flex-col md:mb-1 pb-10 gap-2'>
                            <u onClick={() => setPopUp({ show: true, type: "newsLetter" })} className='cursor-pointer'>{strings?.newsLetter}</u>
                            <u onClick={() => setPopUp({ show: true, type: "contact" })} className='cursor-pointer'>{strings?.contact}</u>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative">
                <video
                    autoPlay
                    muted
                    loop
                    onEnded={(e) => e.target.play()}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                >
                    <source src="/home2Blue.mp4" type="video/mp4" />
                </video>
                {/* Content */}
                <div className="relative z-10 h-screen flex items-center justify-center">
                    <img onClick={() => setPopUp({ show: true, type: 15 })} className="max-w-full h-auto cursor-pointer hover:scale-105 transition-all duration-300" height={500} width={200} src="/15.png" alt="book image" />
                </div>
            </section>
            {handelModalContent()}
        </Spinner>
    );
};

export default Home;
