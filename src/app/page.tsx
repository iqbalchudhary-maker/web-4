'use client';
import React from 'react';

export default function Page() {
  return (
    <main className="flex min-h-screen">
      {/* Sidebar Navbar */}
      <aside className="w-64 bg-green-500 text-white p-6">
        <h1 className="text-2xl font-bold mb-6">ABC Properties</h1>
        <nav className="space-y-3">
          {['Home', 'About', 'Gallery', 'Why Choose Us', 'Contact Us'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '')}`}
              className="block rounded-md bg-red-500 hover:bg-red-600 px-4 py-2 font-semibold"
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>

      {/* Content Sections */}
      <section className="flex-1 p-10 bg-gray-50 space-y-16">
        {/* Home */}
        <div id="home">
          <h2 className="text-3xl font-bold text-green-700">Welcome to ABC Properties</h2>
          <p className="mt-2 text-gray-700">Find your dream home with us.</p>
        </div>

        {/* About */}
        <div id="about">
          <h2 className="text-2xl font-bold text-green-700">About Us</h2>
          <p className="mt-2 text-gray-700">
            ABC Properties is a trusted real estate firm in Bhowana. We provide secure transactions and personalized service.
          </p>
        </div>

        {/* Gallery */}
        <div id="gallery">
          <h2 className="text-2xl font-bold text-green-700">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            <img src="/pic3.jpg" alt="House 1" className="rounded-lg shadow" />
            <img src="/pic3.jpg" alt="House 2" className="rounded-lg shadow" />
            <img src="/pic3.jpg" alt="House 3" className="rounded-lg shadow" />
          </div>
        </div>

        {/* Why Choose Us */}
        <div id="whychooseus">
          <h2 className="text-2xl font-bold text-green-700">Why Choose Us</h2>
          <ul className="list-disc pl-6 text-gray-700 mt-2">
            <li>Local expertise</li>
            <li>Secure transactions</li>
            <li>Personalized service</li>
            <li>After-sale support</li>
          </ul>
        </div>

        {/* Contact */}
        <div id="contactus">
          <h2 className="text-2xl font-bold text-green-700">Contact Us</h2>
          <p className="mt-2 text-gray-700">Location: Kalri Bypass Road, Bhowana</p>
          <div className="flex gap-4 mt-4">
            <span className="p-3 bg-blue-500 text-white rounded-full">FB</span>
            <span className="p-3 bg-emerald-500 text-white rounded-full">☎</span>
            <span className="p-3 bg-teal-500 text-white rounded-full">📱</span>
          </div>
        </div>
      </section>
    </main>
  );
}
