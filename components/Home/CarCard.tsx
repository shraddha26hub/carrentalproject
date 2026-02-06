"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { PiSteeringWheelFill } from "react-icons/pi";
import { FaGasPump } from "react-icons/fa";
import { request, gql } from "graphql-request";

const HYGRAPH_ENDPOINT =
  "https://ap-south-1.cdn.hygraph.com/content/cml6qs41e01ql07w6bjlfunky/master";

const CarCard = ({ car }: any) => {
  const [showForm, setShowForm] = useState(false);
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch locations from Hygraph
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const query = gql`
          query CarLocations {
            carLocations {
              id
              locationName
            }
          }
        `;
        const result = await request(HYGRAPH_ENDPOINT, query);
        setLocations(result.carLocations || []);
      } catch (err) {
        console.error("Failed to fetch locations:", err);
      }
    };
    fetchLocations();
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = {
      clientName: form.clientName.value,
      carName: car.name,
      pickUpLocation: form.pickUpLocation.value,
      pickUpDate: form.pickUpDate.value,
      dropOffDate: form.dropOffDate.value,
      pickUpTime: form.pickUpTime.value,
      dropOffTime: form.dropOffTime.value,
      contactNumber: form.contactNumber.value,
      carRefId: car.id,
    };

    try {
      setLoading(true);
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`Booking submitted successfully for ${car.name}!`);
        setShowForm(false);
      } else {
        console.error("Failed to submit booking:", data);
        alert("Failed to submit booking. Check console for details.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while submitting booking.");
    } finally {
      setLoading(false);
    }
  };

  // Safely get car image
  const carImage = car.image?.url || "/placeholder.png"; // Add a placeholder in public folder
  const carAlt = car.name || "Car image";

  return (
    <div className="group relative bg-gray-50 p-4 rounded-xl border border-transparent hover:bg-white hover:border-blue-500 hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Car Name */}
      <h2 className="text-[20px] font-semibold mb-1 truncate">{car.name}</h2>

      {/* Price */}
      <h2 className="text-[26px] font-bold mb-3 text-blue-600">
        <span className="text-[12px] font-light">$</span>
        {car.price}
        <span className="text-[12px] font-light"> / day</span>
      </h2>

      {/* Image */}
      <div className="h-[160px] flex items-center justify-center mb-4">
        {carImage ? (
          <Image
            src={carImage}
            alt={carAlt}
            width={250}
            height={150}
            className="object-contain group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-64 h-40 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">No Image</span>
          </div>
        )}
      </div>

      {/* Specs */}
      <div className="grid grid-cols-2 gap-4 text-center mt-auto pb-10">
        <div className="flex flex-col items-center">
          <PiSteeringWheelFill className="text-[22px] text-gray-600 mb-1" />
          <h2 className="text-[14px] font-light text-gray-700">{car.carType}</h2>
        </div>
        <div className="flex flex-col items-center">
          <FaGasPump className="text-[22px] text-gray-600 mb-1" />
          <h2 className="text-[14px] font-light text-gray-700">{car.carAvg} MPG</h2>
        </div>
      </div>

      {/* Rent Now Button */}
      <button
        className="absolute bottom-4 left-4 right-4 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-[15px] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto"
        onClick={(e) => {
          e.stopPropagation();
          setShowForm(true);
        }}
      >
        Rent Now
      </button>

      {/* Booking Form Popup */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden relative">
            {/* Left Side - Car Info */}
            <div className="md:w-1/2 p-4 flex flex-col items-center bg-gray-100">
              <Image
                src={carImage}
                alt={carAlt}
                width={300}
                height={200}
                className="object-contain rounded-lg mb-4"
              />
              <h2 className="text-2xl font-bold mb-2">{car.name}</h2>
              <p className="text-blue-600 font-bold mb-1">${car.price} / day</p>
              <p className="mb-1">Type: {car.carType}</p>
              <p>Average: {car.carAvg} MPG</p>
              <p>Location: {car.carLocation?.locationName}</p>
            </div>

            {/* Right Side - Booking Form */}
            <div className="md:w-1/2 p-6 flex flex-col gap-4 relative">
              <h2 className="text-xl font-bold mb-2">Book This Car</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                {/* Client Name */}
                <input
                  name="clientName"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                />

                {/* Pick-Up Location */}
                <select
                  name="pickUpLocation"
                  required
                  className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                >
                  <option value="">Select location</option>
                  {locations.length > 0
                    ? locations.map((loc: any) => (
                        <option key={loc.id} value={loc.locationName}>
                          {loc.locationName}
                        </option>
                      ))
                    : <option disabled>Loading locations...</option>}
                </select>

                {/* Dates */}
                <div className="flex gap-2">
                  <input
                    name="pickUpDate"
                    type="date"
                    required
                    className="border border-gray-300 px-3 py-2 rounded-lg w-1/2"
                  />
                  <input
                    name="dropOffDate"
                    type="date"
                    required
                    className="border border-gray-300 px-3 py-2 rounded-lg w-1/2"
                  />
                </div>

                {/* Times */}
                <div className="flex gap-2">
                  <input
                    name="pickUpTime"
                    type="time"
                    required
                    className="border border-gray-300 px-3 py-2 rounded-lg w-1/2"
                  />
                  <input
                    name="dropOffTime"
                    type="time"
                    required
                    className="border border-gray-300 px-3 py-2 rounded-lg w-1/2"
                  />
                </div>

                {/* Contact Number */}
                <input
                  name="contactNumber"
                  type="tel"
                  placeholder="Enter phone number"
                  required
                  className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                />

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white py-2 rounded-lg font-medium mt-2"
                >
                  {loading ? "Submitting..." : "Submit Booking"}
                </button>
              </form>

              {/* Close */}
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 font-bold"
              >
                X
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarCard;
