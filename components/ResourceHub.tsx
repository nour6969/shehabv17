"use client";

import React from "react";
import { motion } from "motion/react";
import { MessageCircle, Users, Youtube, ArrowRight } from "lucide-react";
import Link from "next/link";

const LINKS = [
  {
    title: "Video Archives",
    subtitle: "YOUTUBE_UPLINK",
    href: "https://www.youtube.com/@engshehabelebady1",
    Icon: Youtube,
    color: "from-cyan-500/20 to-transparent",
    borderColor: "border-cyan-500/30",
    hoverBorder: "group-hover:border-cyan-400",
    glow: "bg-cyan-400",
    highlight: false,
  },
  {
    title: "Personal Guidance",
    subtitle: "DIRECT_COMMS // SECURE LINE",
    href: "https://wa.me/201201212002",
    Icon: MessageCircle,
    color: "from-amber-500/20 to-transparent",
    borderColor: "border-amber-500/50",
    hoverBorder: "group-hover:border-amber-400",
    glow: "bg-amber-400",
    highlight: true,
  },
  {
    title: "Q&A Community",
    subtitle: "GROUP_NET // PEER_CONNECT",
    href: "https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb",
    Icon: Users,
    color: "from-slate-500/20 to-transparent",
    borderColor: "border-slate-700",
    hoverBorder: "group-hover:border-slate-400",
    glow: "bg-slate-400",
    highlight: false,
  },
];

export function ResourceHub() {
  return (
    <section className="relative w-full min-h-screen py-32 flex items-center bg-[#020617] z-20 overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center relative z-10">
        {/* Left Content */}
        <div className="space-y-6 lg:pr-12">
          <h2 className="text-5xl sm:text-7xl font-display font-light text-white leading-[1.1]">
            Uplink <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 to-cyan-600 font-bold uppercase tracking-tighter">
              Established
            </span>
          </h2>
          <p className="text-slate-400 font-light text-lg max-w-md">
            Sync with the central node to access recorded lessons or request
            primary transmission via secure channels.
          </p>
          <div className="flex items-center gap-4 bg-amber-500/10 border border-amber-500/20 px-4 py-2 w-max mt-8">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
            <span className="font-mono text-xs tracking-widest text-amber-500">
              SYSTEM_READY
            </span>
          </div>
        </div>

        {/* Right Content: Data Stack */}
        <div className="flex flex-col gap-6 relative">
          {/* Decorative dashed line down the center for desktop */}
          <div className="absolute left-[39px] top-10 bottom-10 w-px border-l-2 border-dashed border-slate-800/80 -z-10 hidden sm:block" />

          {LINKS.map((link, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
            >
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block outline-none"
              >
                <div
                  className={`relative overflow-hidden bg-slate-900/40 backdrop-blur-md border ${link.borderColor} ${link.hoverBorder} transition-all duration-500 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 rounded-none sm:rounded-xl`}
                >
                  {/* Hover Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                  />

                  {/* Icon Node */}
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#020617] border border-slate-700 group-hover:border-slate-500 group-hover:scale-110 transition-all duration-500 shrink-0">
                    <div
                      className={`absolute inset-0 rounded-full opacity-0 blur-md ${link.glow} group-hover:opacity-40 transition-opacity duration-500`}
                    />
                    <link.Icon
                      className={`w-5 h-5 sm:w-6 sm:h-6 text-slate-400 group-hover:text-white relative z-10 transition-colors ${link.highlight ? "text-amber-400 group-hover:text-amber-300" : ""}`}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 relative z-10 w-full sm:w-auto">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${link.glow} ${link.highlight ? "animate-pulse shadow-[0_0_8px_currentColor]" : ""}`}
                      />
                      <span className="font-mono text-[10px] sm:text-xs text-slate-500 group-hover:text-slate-300 transition-colors uppercase tracking-widest break-all sm:break-normal">
                        {link.subtitle}
                      </span>
                    </div>
                    <h3
                      className={`text-2xl sm:text-3xl font-display transition-colors duration-300 tracking-tight ${link.highlight ? "text-white font-bold" : "text-slate-300 font-light group-hover:text-white"}`}
                    >
                      {link.title}
                    </h3>
                  </div>

                  {/* Arrow */}
                  <div className="relative z-10 text-slate-600 group-hover:text-white sm:group-hover:translate-x-2 transition-all duration-300 self-end sm:self-auto hidden sm:block">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
