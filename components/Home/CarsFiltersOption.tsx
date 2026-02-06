"use client";
import React, { useEffect, useState } from "react";

interface CarsFiltersOptionProps {
  carsList: any[];
  setBrand: (brand: string) => void;
  sortByPrice: (order: "asc" | "desc") => void;
}

const CarsFiltersOption = ({ carsList, setBrand, sortByPrice }: CarsFiltersOptionProps) => {
  const [brandList, setBrandList] = useState<string[]>([]);

  useEffect(() => {
    if (carsList?.length) {
      const brandSet = new Set<string>();
      carsList.forEach((car: any) => brandSet.add(car.carBrand));
      setBrandList(Array.from(brandSet));
    }
  }, [carsList]);

  const handlePriceChange = (value: string) => {
    if (value === "min") sortByPrice("asc");
    else if (value === "max") sortByPrice("desc");
  };

  return (
    <div className="mt-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Cars Catalog
          </h2>
          <p className="text-gray-500 mt-1">
            Explore our cars you might like
          </p>
        </div>

        <div className="flex gap-4 self-start md:self-auto">

          <select
            defaultValue=""
            className="w-48 rounded-lg border border-gray-300 bg-white px-4 py-2"
            onChange={(e) => handlePriceChange(e.target.value)}
          >
            <option value="" disabled>Price</option>
            <option value="min">Min to Max</option>
            <option value="max">Max to Min</option>
          </select>

          <select
            defaultValue=""
            className="w-48 rounded-lg border border-gray-300 bg-white px-4 py-2 hidden md:block"
            onChange={(e) => setBrand(e.target.value)}
          >
            <option value="" disabled>Manufacturer</option>
            {brandList.map((brand, index) => (
              <option key={index} value={brand}>{brand}</option>
            ))}
          </select>

        </div>
      </div>
    </div>
  );
};

export default CarsFiltersOption;
