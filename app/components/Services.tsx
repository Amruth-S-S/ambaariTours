"use client";

import { Hotel, Car, Plane, Map, Ship, Compass } from "lucide-react";
import { useState } from "react";

const services = [
  { icon: Hotel, label: "Hotels", color: "from-orange-400 to-amber-500" },
  { icon: Car, label: "Car Rentals", color: "from-amber-400 to-yellow-500" },
  { icon: Plane, label: "Flights", color: "from-yellow-400 to-orange-500" },
  { icon: Map, label: "Trips", color: "from-orange-500 to-amber-600" },
  { icon: Ship, label: "Cruises", color: "from-amber-500 to-yellow-600" },
  { icon: Compass, label: "Activities", color: "from-yellow-500 to-orange-600" },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative -mt-32 z-20 px-4 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-100">
          {/* Service Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.label}
                  onClick={() => setActive(index)}
                  className={`p-6 transition-all duration-500 hover:scale-105 ${
                    active === index
                      ? `bg-gradient-to-br ${service.color} text-white shadow-lg`
                      : "bg-white text-gray-700 hover:bg-amber-50"
                  }`}
                >
                  <div className="flex flex-col items-center gap-3">
                    <Icon 
                      className={`w-8 h-8 transition-transform duration-500 ${
                        active === index ? "scale-110" : ""
                      }`}
                    />
                    <span className="font-semibold text-sm">{service.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Booking Form */}
          <div className="p-8 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div className="lg:col-span-2">
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  className="w-full px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Check In
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Check Out
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all bg-white"
                />
              </div>

              <div>
                <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-black px-8 py-3 rounded-lg font-bold hover:from-amber-400 hover:to-orange-500 transition-all duration-300 shadow-lg shadow-amber-500/30 hover:scale-105">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}