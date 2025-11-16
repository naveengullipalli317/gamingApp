import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const LanguageToggle = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentLang = useSelector((state) => state.lang);

  const handleToggle = (newLang) => {
    if (newLang !== currentLang) {
      dispatch({ type: 'lang', payload: newLang });
      navigate(`/${newLang}`);
    }
  };

  return (
    <section>
      <div className='fixed w-full z-[999]'>
        <div className='flex pt-3 px-5 justify-between !items-center'>
          <div className=''>
            <img src="/logo.png" alt="logo" />
          </div>
          <div>
            <div className="w-20 h-10 p-[3px] rounded-[20px] bg-gradient-to-r from-[#AE8625] via-[#F7EF8A] to-[#EDC967]">
              <div className="w-full h-full rounded-[18px] bg-black flex items-center justify-between p-[2px]">
                <button
                  onClick={() => handleToggle('en')}
                  className={`flex-1 h-full rounded-full font-bold transition-all duration-300 ${currentLang === 'en' ? 'bg-gradient-to-r from-[#AE8625] via-[#F7EF8A] to-[#EDC967] text-black' : 'bg-transparent text-[#D2AE47]'}`}>
                  EN
                </button>

                <button
                  onClick={() => handleToggle('de')}
                  className={`
            flex-1 h-full rounded-full font-bold transition-all duration-300
            ${currentLang === 'de'
                      ? 'bg-gradient-to-r from-[#AE8625] via-[#F7EF8A] to-[#EDC967] text-black'
                      : 'bg-transparent text-[#D2AE47]'}
          `}
                >
                  DE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section >
  );
};

export default LanguageToggle;
