"use client"
import CarsFiltersOption from '@/components/Home/CarsFiltersOption'
import CarsList from '@/components/Home/CarsList'
import Hero from '@/components/Home/Hero'
import SearchInput from '@/components/Home/SearchInput'
import { getCarsList } from '@/services'
import React, { useEffect, useState } from 'react'

const Page = () => {
  const [carsList,setCarsList]=useState<any>([])
  const [carsOrgList,setCarsOrgList]=useState<any>([])
   useEffect(()=>{
    getCarList_();
   
   },[])
  const getCarList_=async()=>{
    const result=await getCarsList();
    setCarsList(result?.carLists);
    setCarsOrgList(result?.carLists);
  }
  const filterCarList=(brand:string)=>{
    const filterList=carsOrgList.filter((item:any)=>item.carBrand===brand);
    setCarsList(filterList);
  }
  const sortByPrice = (order: "asc" | "desc") => {
  const sorted = [...carsList].sort((a, b): number =>
    order === "asc" ? a.price - b.price : b.price - a.price
  );
  setCarsList(sorted);
};

  return (
    <div className='p-5 sm:px-10 md:px-20'>
   <Hero />
   <SearchInput />
   <CarsFiltersOption carsList={carsOrgList}
   setBrand={(value:string)=>filterCarList(value)}
   sortByPrice={(order) => sortByPrice(order)}/>
   <CarsList carsList={carsList} />
    </div>
  )
}

export default Page
