import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import WhyUs from './components/WhyUs';
import MostOrdered from './components/MostOrdered';
import Offers from './components/Offers';
import OrderNow from './components/OrderNow';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        {/* 🏠 الرئيسية */}
        <Hero />
        <Marquee />
        <About />
        <WhyUs />
        <MostOrdered />
        <Offers />
        <OrderNow />

        {/* 🍔 قائمة الطعام */}
        <div className="section-divider" />
        <Menu />

        {/* ❓ آراء ومراجعات */}
        <div className="section-divider" />
        <Reviews />
        <FAQ />

        {/* 📞 اتصل بنا */}
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
