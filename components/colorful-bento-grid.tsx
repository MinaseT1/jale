import { cn } from "@/lib/utils";
import { useState } from "react";

import { Gift } from 'lucide-react';
import Link from 'next/link';

export const Component = () => {

  return (
    <section id='free-tools' className='bg-white rounded-3xl p-4 my-16 max-w-6xl mx-auto'>

        <div className='flex flex-col md:flex-row items-end justify-between w-full'>
          <div className='flex flex-col my-12 w-full items-start justify-start gap-4'>
            
            <div className='flex flex-col md:flex-row gap-2 items-end w-full justify-between '>
              <h2 className="relative text-4xl md:text-5xl font-sans font-semibold max-w-xl text-left leading-[1em] text-base-content">Comprehensive Support <br/> <span><Gift className="inline-flex text-accent fill-accent/10 rotate-12" size={40} strokeWidth={2} /></span> for Your Business.</h2>
              <p className='max-w-sm font-semibold text-md text-neutral/50'>We provide end-to-end business consulting services to help you grow, optimize operations, and achieve sustainable success.</p>
           </div>

            <div className='flex flex-row text-accent gap-6 items-start justify-center'>
              <p className='text-base whitespace-nowrap font-medium'>7 Core Services</p>
              <p className='text-base whitespace-nowrap font-medium'>Trusted by 100+ Clients</p> 
            </div>
          </div>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-3 md:items-start md:justify-start gap-4 ">
            
            <Link href={"/services/growth-strategy"} className="md:col-span-2 overflow-hidden hover:scale-101 hover:shadow-[-6px_6px_32px_8px_rgba(192,192,192,0.2)] hover:rotate-1 transition-all duration-200 ease-in-out h-[330px] overflow-hidden relative bg-accent/20 rounded-xl flex flex-row items-center gap-8 justify-between px-3 pt-3 pb-6">
            <div className='relative flex flex-col items-start justify-center ml-4 gap-0'>
                <p className='-rotate-1 ml-4 mb-1 text-base-content'>Strategic Planning</p>
                <h3 className='-rotate-1 text-2xl whitespace-nowrap font-semibold text-center px-6 py-2 bg-base-content/90 text-white rounded-full'>Growth Strategy</h3>
              </div>  
              <div className="w-full object-fill rounded-xl">
                
              </div>
            </Link>

            <Link href={"/services/finance"} className="overflow-hidden md:hover:scale-105 hover:shadow-[-6px_6px_32px_8px_rgba(192,192,192,0.2)] hover:rotate-3 transition-all duration-200 ease-in-out relative bg-highlight/20 h-[330px] rounded-xl flex flex-col items-center justify-between px-3 py-6">
              <div className='flex flex-col items-center justify-center gap-1'>
                <p className='rotate-6 mb-1 text-base-content'>Funding Solutions</p>
                <h3 className='rotate-6 text-2xl font-semibold text-center px-6 py-2 bg-base-content/90 text-white rounded-full'>Access to Finance</h3>
                
              </div>  

              <div className="w-full object-fill rounded-xl">
                
              </div>            
            </Link>

            <Link href={"/services/marketing"} className="overflow-hidden md:hover:scale-105 hover:shadow-[-6px_6px_32px_8px_rgba(192,192,192,0.2)] hover:-rotate-3 transition-all duration-200 ease-in-out relative bg-secondary/20 h-[330px] rounded-xl flex flex-col items-center justify-between px-5 py-6">
            
            <div className='flex flex-col items-center justify-center gap-1'>
              <p className='-rotate-3 mb-1 text-base-content'>Brand & Promotion</p>
              <h3 className='-rotate-3 text-2xl font-semibold text-center px-6 py-2 bg-base-content/90 text-white rounded-full'>Marketing</h3>
              
            </div>
            <div className="w-full object-fill rounded-xl">
                
              </div>
            
            </Link>

            <Link href={"/services/operations"} className="overflow-hidden md:hover:scale-105 hover:shadow-[-6px_6px_32px_8px_rgba(192,192,192,0.2)] hover:rotate-4 transition-all duration-200 ease-in-out relative bg-base-100 h-[330px] rounded-xl flex flex-col items-center justify-center px-5 py-6">
              <p className='-rotate-3 mb-1 text-base-content'>Operations & HR</p>
              <h3 className='-rotate-3 text-2xl font-semibold text-center px-6 py-2 bg-base-content/90 text-white rounded-full'>Business Operations</h3>
            </Link>

            <Link href={"/services/succession"} className="flex items-center justify-center overflow-hidden md:hover:scale-105 hover:shadow-[-6px_6px_32px_8px_rgba(192,192,192,0.2)] hover:-rotate-6 transition-all duration-200 ease-in-out relative bg-primary/20 h-[330px] rounded-xl flex flex-col items-center justify-center px-5 py-6">
              <p className='rotate-6 mb-1 text-base-content'>Future Planning</p>
              <h3 className='rotate-6 text-2xl font-semibold text-center px-6 py-2 bg-base-content/90 text-white rounded-full'>Succession Planning</h3>
            </Link>

            <Link href={"/services/organizational-structure"} className="overflow-hidden md:hover:scale-105 hover:shadow-[-6px_6px_32px_8px_rgba(192,192,192,0.2)] hover:rotate-2 transition-all duration-200 ease-in-out relative bg-accent/30 h-[330px] rounded-xl flex flex-col items-center justify-center px-5 py-6">
              <p className='rotate-2 mb-1 text-base-content'>Structure Design</p>
              <h3 className='rotate-2 text-2xl font-semibold text-center px-6 py-2 bg-base-content/90 text-white rounded-full'>Organizational Structure</h3>
            </Link>

            <Link href={"/services/digitalization"} className="overflow-hidden md:hover:scale-105 hover:shadow-[-6px_6px_32px_8px_rgba(192,192,192,0.2)] hover:-rotate-2 transition-all duration-200 ease-in-out relative bg-secondary/30 h-[330px] rounded-xl flex flex-col items-center justify-center px-5 py-6">
              <p className='-rotate-2 mb-1 text-base-content'>Digital Transformation</p>
              <h3 className='-rotate-2 text-2xl font-semibold text-center px-6 py-2 bg-base-content/90 text-white rounded-full'>Digitalizing</h3>
            </Link>
          </div>
      </section>
  );
};
