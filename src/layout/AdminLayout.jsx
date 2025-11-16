import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import LanguageToggle from '../components/LanguageToggle';
import { Outlet, useParams } from 'react-router-dom';
import de from '../i18n/de';
import en from '../i18n/en';
import Footer from '../components/Footer';

const AdminLayout = () => {
  const { lang } = useParams();
  const dispatch = useDispatch();
  const strings = lang === 'de' ? de : en;

  useEffect(() => {
    dispatch({ type: "lang", payload: lang === 'de' ? 'de' : 'en' });
  }, [lang, dispatch]);

  return (
    <div>
      <LanguageToggle strings={strings} />
      <Outlet context={{ strings }} />
      <div className="fixed h-auto bottom-0 left-0 w-full z-[10] flex justify-center pointer-events-none">
        <Footer strings={strings} />
      </div>
    </div>
  );
};

export default AdminLayout
