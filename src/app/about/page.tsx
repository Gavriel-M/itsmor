"use client";

import { motion } from "framer-motion";
import Timeline from "@/components/about/Timeline";
import { EASE_OUT_EXPO } from "@/lib/motion/easing";
import WireframeLogo3D from "@/components/work/WireframeLogo3D";

export default function AboutPage() {
  return (
    <section className="cursor-default min-h-screen w-full pt-32 md:pt-48 px-4 md:px-8 pb-20 overflow-x-clip">
      <div className="relative max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="absolute -top-32 md:-top-48 -right-8 w-2/3 max-w-[600px] aspect-square z-0 opacity-50 pointer-events-none">
          <div className="w-full h-full">
            <WireframeLogo3D zoom={40} />
          </div>
        </div>
        <div className="md:col-span-12 mb-12">
          <motion.h1
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="font-sans font-bold text-6xl md:text-8xl tracking-tighter text-text"
          >
            ABOUT
          </motion.h1>
        </div>

        {/* Main Content */}
        <div className="md:col-span-8">
          <motion.h2
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: EASE_OUT_EXPO }}
            className="font-sans text-2xl md:text-5xl leading-tight font-bold tracking-tight text-balance"
          >
            Code is the medium. The experience is the point.
          </motion.h2>

          <motion.p
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="font-sans text-base md:text-lg leading-relaxed opacity-80 mt-12 max-w-2xl"
          >
            Full-stack engineer at Logz.io since 2023. I work on OrionIQ, an
            agent platform that investigates production and acts on it, and I
            designed how its frontend ships inside Logz.io&apos;s main product.
            Before that I proposed and led LUI (Logz UI), the Logz.io design
            system, and moved Cloud SIEM into Logz.io&apos;s new application
            while acting as team lead. I orchestrate coding agents spec-first,
            and nothing reaches main without me. Munich-based. EU citizen.
          </motion.p>

          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: EASE_OUT_EXPO }}
          >
            <Timeline />
          </motion.div>
        </div>

        {/* Sidebar / Details */}
        <div className="md:col-span-4 md:pl-8 border-l border-black/10">
          <motion.div
            initial={{ x: 20 }}
            animate={{ x: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: EASE_OUT_EXPO }}
            className="space-y-12"
          >
            {/* Stack */}
            <div>
              <h3 className="font-mono text-xs text-terracotta uppercase tracking-widest mb-4">
                Professional Stack
              </h3>
              <ul className="font-sans text-sm md:text-base space-y-2">
                <li>TypeScript / React / Node.js</li>
                <li>TanStack Query, Router and Table</li>
                <li>Emotion / xstyled / Storybook</li>
                <li>AWS Bedrock / Prisma / SQL</li>
                <li>Claude Code / Cursor / MCP</li>
                <li>Runtime loading / Web Workers / OPFS</li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-mono text-xs text-terracotta uppercase tracking-widest mb-4">
                Areas of Expertise
              </h3>
              <ul className="font-sans text-sm md:text-base space-y-2">
                <li>AI Products</li>
                <li>Frontend Architecture</li>
                <li>Design Systems</li>
                <li>Agentic Engineering</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
