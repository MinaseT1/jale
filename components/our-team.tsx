"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface TeamMember {
  name: string;
  title: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Tamirat Weldsenbet",
    title: "CEO & Project Leader",
    image: "/Tamrat.png"
  },
  {
    name: "Yeshiwas Agazhu",
    title: "Expert I",
    image: "/Yeshiwas.png"
  },
  {
    name: "Sintayehu Damtew",
    title: "Expert II",
    image: "/Sintayehu.png"
  },
  {
    name: "Nebil Teshome",
    title: "Expert III",
    image: "/Nebil.png"
  }
];

export function OurTeam() {
  return (
    <section className="py-20 px-4 bg-white">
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
                Our Team
              </Badge>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-sans">
            Meet Our Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our dedicated team of professionals brings years of experience in business consulting, 
            entrepreneurship, and social development to help your organization thrive.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className={`transition-transform duration-300 group-hover:scale-105 ${
                      member.name === "Tamirat Weldsenbet" 
                        ? "object-cover object-center" 
                        : member.name === "Yeshiwas Agazhu"
                        ? "object-cover object-[center_20%]"
                        : member.name === "Sintayehu Damtew"
                        ? "object-cover object-[center_15%]"
                        : "object-cover object-[center_25%]"
                    }`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#2e368f] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 font-medium">
                    {member.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Together, our team combines expertise in business development, financial consulting, 
            project management, and social affairs to deliver comprehensive solutions that drive 
            sustainable growth and positive impact for our clients.
          </p>
        </motion.div>
      </div>
    </section>
  );
}