import React from "react";
import { ShoppingCart, Moon, Sun, Search, Phone, Instagram, Facebook } from "lucide-react"; // Using Lucide for modern icons
import "./ExtraComponents.css";

const ExtraComponents = () => {
  return (
    <div className="bg-ivory text-darkText font-[Montserrat]">

      {/* ================= NAVBAR ================= */}
  <nav className="sticky top-0 z-50 bg-white shadow-md px-[8%] py-5 flex items-center justify-between">

    <div className="text-emeraldDark text-2xl font-playfair font-bold">
      AL-MEHMAN
    </div>

    <ul className="hidden md:flex gap-8 font-semibold text-sm">
      <li><a className="hover:text-gold duration-300" href="#">Home</a></li>
      <li><a className="hover:text-gold duration-300" href="#">Suites</a></li>
      <li><a className="hover:text-gold duration-300" href="#">Dining</a></li>
      <li><a className="hover:text-gold duration-300" href="#">Contact</a></li>
    </ul>

    <a
      href="#"
      className="bg-emeraldDark text-white px-6 py-3 rounded-md font-semibold hover:bg-gold duration-300"
    >
      Book Now
    </a>

  </nav>

  {/* ================= HERO ================= */}
  <header
    className="h-[90vh] bg-cover bg-center flex flex-col items-center justify-center text-center text-white px-5"
    style={{
      backgroundImage:
        "linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,.5)), url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1350&q=80')",
    }}
  >
    <h1 className="font-urdu text-6xl mb-5 text-gold drop-shadow-lg">
      خوش آمدید
    </h1>

    <p className="italic font-playfair max-w-xl text-lg">
      Experience the warmth of Pakistani hospitality in a setting of timeless luxury.
    </p>
  </header>

  {/* ================= ROOMS ================= */}
  <section className="py-20 px-[10%] text-center">

    <h2 className="font-urdu text-5xl mb-4 text-gold">
      ہمارے پرتعیش کمرے
    </h2>

    <p className="mb-12">
      Our Rooms: Designed with a blend of heritage and modern comfort.
    </p>

    <div className="grid md:grid-cols-2 gap-8">

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 duration-300">
        <img
          className="h-[250px] w-full object-cover"
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80"
        />
        <div className="p-6">
          <h3 className="text-xl font-semibold">The Mughal Suite</h3>
          <p>Experience royalty with handcrafted furniture and silk tapestries.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 duration-300">
        <img
          className="h-[250px] w-full object-cover"
          src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80"
        />
        <div className="p-6">
          <h3 className="text-xl font-semibold">The Indus Deluxe</h3>
          <p>Modern amenities with a panoramic view of the valley.</p>
        </div>
      </div>

    </div>
  </section>

  {/* ================= DINING ================= */}
  <section className="bg-[#f4f1ea] py-20 px-[10%] text-center">

    <h2 className="font-urdu text-5xl mb-4 text-gold">
      لذیذ پکوان اور چائے
    </h2>

    <p className="mb-12">
      Exquisite Dining: From the streets of Quetta to the kitchens of Lahore.
    </p>

    <div className="grid md:grid-cols-2 gap-8">

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 duration-300">
        <img
          className="h-[250px] w-full object-cover"
          src="https://images.unsplash.com/photo-1599307767316-776533da941c?auto=format&fit=crop&w=600&q=80"
        />
        <div className="p-6">
          <h3 className="text-xl font-semibold">Artisan Chai & Paratha</h3>
          <p>
            Our signature Quetta-style tea served with flaky, layered parathas.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 duration-300">
        <img
          className="h-[250px] w-full object-cover"
          src="https://images.unsplash.com/photo-1603894584202-938269b3e15a?auto=format&fit=crop&w=600&q=80"
        />
        <div className="p-6">
          <h3 className="text-xl font-semibold">Traditional Cuisine</h3>
          <p>
            Organic, farm-to-table Desi specialties prepared by master chefs.
          </p>
        </div>
      </div>

    </div>
  </section>

  {/* ================= FOOTER ================= */}
  <footer className="bg-emeraldDark text-white py-14 px-[10%] text-center">

    <h2 className="font-urdu text-4xl mb-3 text-white">
      رابطہ کریں
    </h2>

    <p>info@almehmanhotel.com | +92 300 1234567</p>

    <p className="mt-5 text-sm opacity-70">
      © 2024 Al-Mehman Heritage Hotel. All Rights Reserved.
    </p>

  </footer>

</div>

  
  );
};

export default ExtraComponents;
