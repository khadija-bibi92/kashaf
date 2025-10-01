"use client";
import Image from "next/image";
import Link from "next/link";

export default function CityGuide() {
  return (
    <main className="bg-gradient-to-b from-yellow-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-yellow-700 italic">🌆 CityGuide</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-yellow-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-yellow-600">About</Link></li>
            <li><Link href="#travel" className="hover:text-yellow-600">Travel</Link></li>
            <li><Link href="#videos" className="hover:text-yellow-600">Videos</Link></li>
            <li><Link href="#contact" className="hover:text-yellow-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section (Banner) */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image src="/city-banner.jpg" alt="City Banner" layout="fill" objectFit="cover" className="z-[-1] brightness-75" />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">Discover The City</h2>
          <p className="text-xl italic">Hotels, Travel, and City Life in One Place 🌍</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-yellow-700 mb-8">About The City</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          CityGuide helps you explore the best places to visit, stay, and eat.  
          Whether you’re a tourist or a local, find hotels, attractions, and travel options with ease.  
          Experience culture, history, and modern lifestyle in just a few clicks.
        </p>
      </section>

      {/* Travel & Hotel Section with 1 Picture */}
      <section id="travel" className="container mx-auto py-20">
        <h2 className="text-4xl font-bold italic text-yellow-700 text-center mb-12">Travel & Hotels</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Pic */}
          <Image src="/a.jpg" alt="Hotel Image" width={600} height={400} className="rounded-2xl shadow-lg" />
          <div className="space-y-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🏨 Luxury Hotels</h3>
              <p className="italic text-gray-700">Find affordable to luxury hotels with easy booking options.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🚖 Travel Services</h3>
              <p className="italic text-gray-700">Book taxis, rental cars, and city tours at your convenience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-yellow-700 mb-12">Explore The City</h2>
        <p className="text-lg italic text-gray-700 mb-8">
          Watch our travel guides and hotel tours to get the best city experience.
        </p>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Video 1 */}
          <div className="aspect-w-16 aspect-h-9 shadow-lg rounded-2xl overflow-hidden">
            <iframe
              className="w-full h-[300px]"
              src="https://www.youtube.com/embed/Scxs7L0vhZ4"
              title="City Tour Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
          {/* Video 2 */}
          <div className="aspect-w-16 aspect-h-9 shadow-lg rounded-2xl overflow-hidden">
            <iframe
              className="w-full h-[300px]"
              src="https://www.youtube.com/embed/eX2qFMC8cFo"
              title="Hotel Tour Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-yellow-700 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Planning your trip? Contact us for hotel bookings and travel advice 🌍
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-yellow-600 text-white w-full py-3 rounded-full hover:bg-yellow-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-yellow-700 py-6 text-center text-white">
        <p className="italic">© 2025 CityGuide. Discover The City 🌆</p>
      </footer>
    </main>
  );
}

