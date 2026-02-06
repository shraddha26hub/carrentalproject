"use client";
import React, { useState } from "react";
import CarCard from "./CarCard";

const CarsList = ({ carsList }: { carsList: any[] }) => {
  const [selectedCar, setSelectedCar] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (car: any) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedCar(null);
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {carsList.map((car) => (
          <CarCard key={car.id} car={car} openModal={() => openModal(car)} />
        ))}
      </div>

      {isModalOpen && selectedCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white w-full max-w-4xl rounded-xl flex flex-col md:flex-row overflow-hidden relative">

            <div className="md:w-1/2 p-4 bg-gray-100 flex flex-col items-center">
              <img
                src={selectedCar.image?.url}
                alt={selectedCar.name}
                className="object-contain rounded-lg mb-4 w-full h-60"
              />
              <h2 className="text-2xl font-bold mb-2">{selectedCar.name}</h2>
              <p className="text-blue-600 font-bold mb-1">${selectedCar.price} / day</p>
              <p className="mb-1">Type: {selectedCar.carType}</p>
              <p>Average: {selectedCar.carAvg} MPG</p>
              <p>Location: {selectedCar.carLocation?.locationName}</p>
            </div>

            <div className="md:w-1/2 p-6 flex flex-col gap-4 relative">
              <h2 className="text-xl font-bold mb-2">Book This Car</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(`Booking submitted for ${selectedCar.name}!`);
                  closeModal();
                }}
                className="flex flex-col gap-3"
              >

                <div>
                  <label className="block mb-1 font-medium">Pick-Up Location</label>
                  <select
                    className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                    required
                  >
                    <option value="">
                      {selectedCar.carLocation?.locationName || "Select location"}
                    </option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <div className="w-1/2">
                    <label className="block mb-1 font-medium">Pick-Up Date</label>
                    <input
                      type="date"
                      required
                      className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                    />
                  </div>
                  <div className="w-1/2">
                    <label className="block mb-1 font-medium">Drop-Off Date</label>
                    <input
                      type="date"
                      required
                      className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="w-1/2">
                    <label className="block mb-1 font-medium">Pick-Up Time</label>
                    <input
                      type="time"
                      required
                      className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                    />
                  </div>
                  <div className="w-1/2">
                    <label className="block mb-1 font-medium">Drop-Off Time</label>
                    <input
                      type="time"
                      required
                      className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 font-medium">Contact Number</label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    required
                    className="border border-gray-300 px-3 py-2 rounded-lg w-full"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-600 text-white py-2 rounded-lg font-medium mt-2"
                >
                  Submit Booking
                </button>
              </form>

              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 font-bold"
              >
                X
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CarsList;
