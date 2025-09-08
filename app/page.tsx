"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";
import { GridPattern } from "@/components/ui/grid-pattern";
import { Spotlight } from "@/components/spotlight-new";
import { Header } from "@/components/navbar";
import { 
  GearIcon, 
  RocketIcon, 
  BookmarkIcon, 
  HomeIcon, 
  PersonIcon, 
} from "@radix-ui/react-icons"; 

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { Badge } from "@/components/ui/badge";
import { Component as ColorfulBentoGrid } from "@/components/colorful-bento-grid";

const features = [ 
  { 
    Icon: GearIcon, 
    name: "Business and Financial Consulting", 
    description: "Providing tailored solutions to private companies, NGOs, and government bodies.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3", 
  }, 
  { 
    Icon: RocketIcon, 
    name: "Entrepreneurship Development", 
    description: "Supporting SMEs and startups through advisory services, training, and mentorship.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3", 
  }, 
  { 
    Icon: BookmarkIcon, 
    name: "Skill Development", 
    description: "Delivering vocational training and workforce development programs.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4", 
  }, 
  { 
    Icon: HomeIcon, 
    name: "Agriculture and Supply Chain Management", 
    description: "Offering insights and solutions to enhance productivity and competitiveness.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2", 
  }, 
  { 
    Icon: PersonIcon, 
    name: "Social Development Programs", 
    description: "Focusing on food and nutrition, livelihood enhancement, and inclusive hiring practices.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4", 
  }, 
]; 

function BentoDemo() { 
  return ( 
    <BentoGrid className="lg:grid-rows-3"> 
      {features.map((feature) => ( 
        <BentoCard key={feature.name} {...feature} /> 
      ))} 
    </BentoGrid> 
  ); 
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
      <Spotlight />
      <Header />
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Grid Pattern Background */}
        <GridPattern
          width={60}
          height={60}
          x={-1}
          y={-1}
          strokeDasharray="0"
          className="absolute inset-0 h-full w-full fill-blue-100/20 stroke-blue-200/30"
          squares={[
            [4, 4],
            [5, 1],
            [8, 2],
            [5, 6],
            [10, 10],
            [12, 3],
            [15, 8],
            [2, 9],
            [18, 5],
            [7, 12],
          ]}
        />
        
        <motion.div
          initial={{ opacity: 0.0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="relative mx-auto max-w-7xl px-6 pt-32 sm:pt-40 pb-16 w-full"
        >
          <div className="mx-auto text-center flex flex-col justify-center" style={{ minHeight: 'calc(100vh - 12rem)', width: '100%', overflow: 'visible', padding: '0 1rem', maxWidth: 'none' }}>
            {/* Logo */}
            <div className="mb-4 sm:mb-6">
              <Image
                src="/Jale Logo PNG.png"
                alt="JALE Consultancy Service Logo"
                width={120}
                height={120}
                className="mx-auto sm:w-[150px] sm:h-[150px]"
                priority
              />
            </div>
            
            {/* Main Heading */}
            <h1 className="text-3xl tracking-tight sm:text-6xl lg:text-9xl mb-4 sm:mb-6 py-2 sm:py-3" style={{
              background: 'linear-gradient(135deg, #4a5568 0%, #a0aec0 50%, #e2e8f0 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontWeight: 'bold',
              lineHeight: '1.2',
              overflow: 'visible'
            }}>
              JALE CONSULTANCY
            </h1>
            
            {/* Subheading */}
            <p className="mt-2 sm:mt-4 text-lg sm:text-xl leading-7 sm:leading-9 text-gray-600 max-w-4xl mx-auto px-4">
              Empower businesses and brands through exceptional solutions that drive growth, resilience, and long-term success.

            </p>
          
            
            {/* CTA Buttons */}
            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-8 px-4">
              <a
                href="#services"
                className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
              >
                Our Services
              </a>
              <a
                href="#contact"
                className="text-sm font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors"
              >
                Contact Us <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-sky-400 to-indigo-600 rounded-full p-[2px] flex items-center justify-center">
                <Badge className="bg-white hover:bg-white text-gray-900 rounded-full border-none">
                  Our Services
                </Badge>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{fontFamily: 'Helvetica, Arial, sans-serif'}}>
            Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored consulting services to drive your business forward
            </p>
          </motion.div>

          <BentoDemo />
        </div>
      </section>

      {/* Supports for Our Clients Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-sky-400 to-indigo-600 rounded-full p-[2px] flex items-center justify-center">
                <Badge className="bg-background hover:bg-background text-foreground rounded-full border-none">
                  Client Support
                </Badge>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{fontFamily: 'Helvetica, Arial, sans-serif'}}>
              Supports for Our Clients
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive resources and tools to empower your business journey
            </p>
          </div>
          <ColorfulBentoGrid />
        </div>
      </section>
    </div>
  );
}
