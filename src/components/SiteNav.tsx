"use client";

import Link from "next/link";
import { motion } from "motion/react";

export function SiteNav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-[1280px] px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-[20px] font-normal lowercase tracking-tight text-chalk">noir</span>
          <span className="flex gap-[3px] ml-1">
            <span className="block w-[2px] h-[14px] bg-chalk" />
            <span className="block w-[2px] h-[14px] bg-chalk" />
            <span className="block w-[2px] h-[14px] bg-chalk" />
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {["Об'єкти", "Послуги", "Про нас", "Журнал"].map((label) => (
            <a key={label} href="#" className="text-[14px] font-medium text-chalk/80 hover:text-chalk transition-colors">{label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn-pill btn-ghost hidden sm:inline-flex">Зв'язатися</a>
      </div>
    </motion.header>
  );
}
