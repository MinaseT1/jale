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
  BarChartIcon,
  LightningBoltIcon,
  GlobeIcon,
  TargetIcon,
  MagnifyingGlassIcon,
  LayersIcon,
  CubeIcon,
  DashboardIcon,
  ReaderIcon,
  ClipboardIcon
} from "@radix-ui/react-icons"; 

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { Badge } from "@/components/ui/badge";
import { Component as ColorfulBentoGrid } from "@/components/colorful-bento-grid";
import { Component as Footer } from "@/components/footer-taped-design";
import { Contact2 } from "@/components/contact-2";
import { About3 } from "@/components/about-3";
import { OurTeam } from "@/components/our-team";

const features = [ 
  { 
    Icon: BarChartIcon, 
    name: "Business and Financial Consulting", 
    description: "Providing tailored solutions to private companies, NGOs, and government bodies.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:row-start-1 lg:row-end-3 lg:col-start-1 lg:col-end-2", 
  }, 
  { 
    Icon: RocketIcon, 
    name: "Entrepreneurship Development and Business Growth", 
    description: "Supporting SMEs and startups through advisory services, training, and mentorship.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2", 
  }, 
  { 
    Icon: LightningBoltIcon, 
    name: "Strategic Planning and Business Development", 
    description: "Helping organizations develop comprehensive strategies for growth and sustainability.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2", 
  }, 
  { 
    Icon: LayersIcon, 
    name: "Agriculture and Supply Chain Management", 
    description: "Offering insights and solutions to enhance productivity and competitiveness.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4", 
  }, 
  { 
    Icon: GlobeIcon, 
    name: "Social Development and Community Resilience", 
    description: "Focusing on food and nutrition, livelihood enhancement, and inclusive hiring practices.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3", 
  }, 
  { 
    Icon: DashboardIcon, 
    name: "Financial Literacy and Access to Capital", 
    description: "Facilitating access to finance and improving financial literacy for enterprises.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-2 lg:row-end-3", 
  }, 
  { 
    Icon: TargetIcon, 
    name: "Youth Empowerment and Gender Inclusivity", 
    description: "Promoting inclusive growth and empowering youth and women entrepreneurs.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-4 lg:row-end-5", 
  }, 
  { 
    Icon: MagnifyingGlassIcon, 
    name: "Market Systems and Commercialization", 
    description: "Developing market linkages and commercialization strategies for businesses.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-3 lg:row-end-4", 
  }, 
  { 
    Icon: CubeIcon, 
    name: "Technology-Driven Solutions", 
    description: "Implementing innovative technology solutions for business growth.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-3 lg:row-end-4", 
  }, 
  { 
    Icon: ClipboardIcon, 
    name: "Monitoring and Evaluation", 
    description: "Providing comprehensive M&E services to track progress and impact.", 
    href: "/", 
    background: <img className="absolute -right-20 -top-20 opacity-60" />, 
    className: "lg:col-start-2 lg:col-end-4 lg:row-start-4 lg:row-end-5", 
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
    <div className="min-h-screen bg-gradient-to-br from-[#2e368f]/5 via-white to-[#2e3192]/5 overflow-hidden">
      <Spotlight />
      <Header />
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center overflow-x-hidden">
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
          <div className="mx-auto text-center flex flex-col justify-center max-w-full" style={{ minHeight: 'calc(100vh - 12rem)' }}>
            {/* Logo */}
            <div className="mb-4 sm:mb-6">
              <Image
                src="/Jale logoo.png"
                alt="JALE Consultancy Service Logo"
                width={120}
                height={120}
                className="mx-auto sm:w-[150px] sm:h-[150px]"
                priority
              />
            </div>
            
            {/* Main Heading */}
            <motion.h1 
              initial={{ 
                opacity: 0, 
                filter: 'blur(20px)',
                scale: 0.8
              }}
              animate={{ 
                opacity: 1, 
                filter: 'blur(0px)',
                scale: 1
              }}
              transition={{
                duration: 1.5,
                delay: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="text-3xl tracking-tight sm:text-6xl lg:text-9xl mb-4 sm:mb-6 py-2 sm:py-3 break-words font-sans" 
              style={{
                background: 'linear-gradient(135deg, #4a5568 0%, #a0aec0 50%, #e2e8f0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 'bold',
                lineHeight: '1.2'
              }}
            >
              JALE CONSULTANCY
            </motion.h1>
            
            {/* Subheading */}
            <motion.p 
              initial={{ 
                opacity: 0, 
                y: 20,
                filter: 'blur(10px)'
              }}
              animate={{ 
                opacity: 1, 
                y: 0,
                filter: 'blur(0px)'
              }}
              transition={{
                duration: 1.2,
                delay: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="mt-2 sm:mt-4 text-lg sm:text-xl leading-7 sm:leading-9 text-gray-600 max-w-4xl mx-auto px-4"
            >
              Empower businesses by creating exceptional digital experiences and fostering sustainable, competitive enterprises in Ethiopia.
            </motion.p>
          
            
            {/* CTA Buttons */}
            <motion.div 
              initial={{ 
                opacity: 0, 
                y: 30,
                filter: 'blur(8px)'
              }}
              animate={{ 
                opacity: 1, 
                y: 0,
                filter: 'blur(0px)'
              }}
              transition={{
                duration: 1,
                delay: 1.8,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-8 px-4"
            >
              <a
                href="#services"
                className="rounded-md bg-[#2e368f] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2e3192] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e368f] transition-colors"
              >
                Our Services
              </a>
              <a
                href="#contact"
                className="text-sm font-semibold leading-6 text-gray-900 hover:text-[#2e368f] transition-colors"
              >
                Contact Us <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Our Impact in Numbers Section */}
      <section className="py-20 px-4 bg-white overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl p-10 md:p-16">
            <div className="flex flex-col gap-4 text-center md:text-left">
              <h2 className="text-4xl font-semibold">Our Impact in Numbers</h2>
              <p className="max-w-screen-sm text-muted-foreground">
                Creating lasting impact through training, advisory, and research services across Ethiopia.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap justify-between gap-10 text-center">
              <div className="flex flex-col gap-4">
                <p>Jobs Created</p>
                <span className="text-4xl font-semibold md:text-5xl">
                  2000+
                </span>
              </div>
              <div className="flex flex-col gap-4">
                <p>Enterprises Supported</p>
                <span className="text-4xl font-semibold md:text-5xl">
                  500+
                </span>
              </div>
              <div className="flex flex-col gap-4">
                <p>Access to Finance</p>
                <span className="text-4xl font-semibold md:text-5xl">
                  ETB 107M+
                </span>
              </div>
              <div className="flex flex-col gap-4">
                <p>Years of Experience</p>
                <span className="text-4xl font-semibold md:text-5xl">
                  15+
                </span>
              </div>
            </div>
            <div className="pointer-events-none absolute -top-1 right-1 z-10 hidden h-full w-full bg-[linear-gradient(to_right,hsl(var(--muted-foreground))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted-foreground))_1px,transparent_1px)] bg-[size:80px_80px] opacity-15 [mask-image:linear-gradient(to_bottom_right,#000,transparent,transparent)] md:block"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-[#2e368f] to-[#2e3192] rounded-full p-[2px] flex items-center justify-center">
                <Badge className="bg-white hover:bg-white text-gray-900 rounded-full border-none">
                  Our Services
                </Badge>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-sans">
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
      <section className="py-20 overflow-x-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-[#2e368f] to-[#2e3192] rounded-full p-[2px] flex items-center justify-center">
                <Badge className="bg-background hover:bg-background text-foreground rounded-full border-none">
                  Client Support
                </Badge>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-sans">
              Supports for Our Clients
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive resources and tools to empower your business journey
            </p>
          </div>
          <ColorfulBentoGrid />
        </div>
      </section>

      {/* About Us Section */}
       <About3 
         title="About JALE Consultancy"
         description="JALE Consultancy Service is a business, entrepreneurship, management, finance and social affairs consulting firm established by certified professionals. It provides training, consulting, and research services to private, government, and non-government organizations in areas of business, management, entrepreneurship, and social affairs."
         mainImage={{
           src: "/jaleteam.png",
           alt: "JALE Consultancy Team"
         }}
         secondaryImage={{
           src: "/kml.png",
           alt: "JALE Consultancy Office"
         }}
         breakout={{
           src: "/Jale logoo.png",
           alt: "JALE Consultancy Logo",
           title: "Empowering Businesses Since 2010",
           description: "Providing training, consulting, and research services to private, government, and non-government organizations in areas of business, management, entrepreneurship, and social affairs.",
           buttonText: "Contact Us",
           buttonUrl: "#contact"
         }}
        
    
       />

      {/* Our Team Section */}
      <OurTeam />

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-[#2e368f] to-[#2e3192] rounded-full p-[2px] flex items-center justify-center">
                <Badge className="bg-white hover:bg-white text-gray-900 rounded-full border-none">
                  Contact Us
                </Badge>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-sans">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to transform your business? Contact JALE Consultancy for professional consulting services.
            </p>
          </motion.div>
          
          <Contact2 
            title=""
            description=""
            phone="+251 913 518 578 / +251 905 464 570"
            email="tamiratwoldesenbet@gmail.com"
            web={{ label: "JALE Consultancy", url: "/" }}
          />
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
