"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CinemaVideo } from "@/components/CinemaVideo";
import heroImg from "@/assets/hero-penthouse.jpg";
import villaImg from "@/assets/property-villa.jpg";
import loftImg from "@/assets/property-loft.jpg";
import townhouseImg from "@/assets/property-townhouse.jpg";
import commercialImg from "@/assets/property-commercial.jpg";
import agentImg from "@/assets/agent-portrait.jpg";

const ease = [0.2, 0.7, 0.2, 1] as const;

function Reveal({
  children,
  delay = 0,
  y = 30,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-void"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <CinemaVideo
          src="/videos/hero-video.mp4"
          poster={heroImg.src}
          alt="Кінематографічний кадр пентхауса"
          large
          autoPlay
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/30 via-void/10 to-void pointer-events-none" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-[1280px] h-full px-5 flex flex-col justify-end pb-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          className="meta-caps text-bone mb-8"
        >
          — Кінематографічна нерухомість · з 2014
        </motion.p>
        <h1 className="hero-display text-chalk max-w-[14ch]">
          {"Тиша,".split("").map((c, i) => (
            <motion.span
              key={`a${i}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.5 + i * 0.04 }}
              className="inline-block"
            >
              {c === " " ? "\u00A0" : c}
            </motion.span>
          ))}
          <br />
          <span className="italic text-linen">
            {"у якій чути дім.".split("").map((c, i) => (
              <motion.span
                key={`b${i}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.9 + i * 0.03 }}
                className="inline-block"
              >
                {c === " " ? "\u00A0" : c}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 1.5 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <a href="#objects" className="btn-pill btn-primary">
            Переглянути об'єкти →
          </a>
          <a href="#contact" className="btn-pill btn-ghost">
            Особиста консультація
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="meta-caps text-smoke"
        >
          ↓ прокрутіть
        </motion.div>
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Київ",
    "·",
    "Львів",
    "·",
    "Одеса",
    "·",
    "Дніпро",
    "·",
    "Карпати",
    "·",
    "Узбережжя",
    "·",
    "Закордон",
    "·",
  ];
  return (
    <section className="border-y border-graphite py-10 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(2)].map((_, k) => (
          <div key={k} className="flex shrink-0">
            {items.map((it, i) => (
              <span
                key={`${k}-${i}`}
                className="font-display italic text-[64px] leading-none text-chalk/90 mx-8"
              >
                {it}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

type Property = {
  title: string;
  meta: string;
  price: string;
  badge: string;
  img: { src: string };
  alt: string;
  video?: string;
};

const properties: Property[] = [
  {
    title: "Пентхаус на 32 поверсі",
    meta: "Київ · Печерськ · 280 м²",
    price: "$ 2 400 000",
    badge: "Новинка",
    img: heroImg,
    alt: "Пентхаус з панорамою міста",
    video: "/videos/hero-video.mp4",
  },
  {
    title: "Вілла біля води",
    meta: "Одеська обл. · 540 м²",
    price: "$ 1 850 000",
    badge: "Ексклюзив",
    img: villaImg,
    alt: "Сучасна вілла з басейном",
    video: "/videos/video-villa.mp4",
  },
  {
    title: "Лофт у промзоні XIX ст.",
    meta: "Львів · Підзамче · 165 м²",
    price: "$ 420 000",
    badge: "Архітектура",
    img: loftImg,
    alt: "Лофт з високими вікнами",
    video: "/videos/video-loft.mp4",
  },
  {
    title: "Таунхаус у тихому кварталі",
    meta: "Київ · Подол · 210 м²",
    price: "$ 680 000",
    badge: "Сім'я",
    img: townhouseImg,
    alt: "Таунхаус увечері",
    video: "/videos/video-villa.mp4",
  },
];

function PropertyCard({ p, index }: { p: Property; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease, delay: index * 0.08 }}
      className="editorial-card relative group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        {p.video ? (
          <CinemaVideo
            src={p.video}
            poster={p.img.src}
            alt={p.alt}
          />
        ) : (
          <motion.img
            src={p.img.src}
            alt={p.alt}
            loading="lazy"
            width={1280}
            height={1600}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 1.2, ease }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent pointer-events-none" />

        <div
          className="absolute top-4 right-4 z-10 px-[11px] py-[5px] rounded-full meta-caps text-chalk bg-white/[0.08] backdrop-blur-sm"
          style={{ boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08)" }}
        >
          {p.badge}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 pointer-events-none">
          <p className="meta-caps text-bone mb-3">{p.meta}</p>
          <h3 className="font-display text-[28px] md:text-[34px] leading-[1.1] text-chalk mb-4 max-w-[18ch]">
            {p.title}
          </h3>
          <div className="flex items-end justify-between gap-4">
            <span className="text-[20px] text-linen font-light">
              {p.price}
            </span>
            <span className="meta-caps text-chalk opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-500">
              Деталі →
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Objects() {
  return (
    <section id="objects" className="py-24 md:py-32 bg-void">
      <div className="mx-auto max-w-[1280px] px-5">
        <Reveal>
          <div className="flex items-end justify-between gap-8 mb-16 md:mb-20">
            <div>
              <p className="meta-caps text-smoke mb-6">
                — Поточні пропозиції
              </p>
              <h2 className="section-display text-chalk max-w-[14ch]">
                Об'єкти, які{" "}
                <span className="italic text-linen">світять</span> зсередини.
              </h2>
            </div>
            <a
              href="#"
              className="hidden md:inline-flex btn-pill btn-ghost shrink-0"
            >
              Весь каталог →
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {properties.map((p, i) => (
            <PropertyCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { v: "11", l: "Років на ринку" },
    { v: "340+", l: "Угод закрито" },
    { v: "$ 1.2B", l: "Сукупна вартість" },
    { v: "98%", l: "Клієнтів повертаються" },
  ];
  return (
    <section className="py-24 md:py-32 bg-void border-t border-graphite">
      <div className="mx-auto max-w-[1280px] px-5">
        <Reveal>
          <p className="meta-caps text-smoke text-center mb-10">
            — Цифри без шуму
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="text-center">
                <div className="font-display text-[60px] md:text-[88px] leading-none text-chalk tracking-[-0.04em]">
                  {s.v}
                </div>
                <div className="meta-caps text-bone mt-4">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      n: "01",
      t: "Слухаємо",
      d: "Розмова, де ви говорите, а ми ставимо точні запитання. Без шаблонів — кожен бриф унікальний.",
    },
    {
      n: "02",
      t: "Шукаємо",
      d: "Особистий пошук поза публічними базами. Доступ до закритого пулу та off-market пропозицій.",
    },
    {
      n: "03",
      t: "Показуємо",
      d: "Кінематографічні візити в зручний час. Юристи, оцінювачі, архітектори — поруч на кожному показі.",
    },
    {
      n: "04",
      t: "Завершуємо",
      d: "Прозора угода від депозиту до ключів. Супровід після переїзду — рік, без додаткової оплати.",
    },
  ];
  return (
    <section className="py-24 md:py-32 bg-void">
      <div className="mx-auto max-w-[1280px] px-5">
        <Reveal>
          <div className="text-center mb-20">
            <p className="meta-caps text-smoke mb-6">— Як ми працюємо</p>
            <h2 className="section-display text-chalk max-w-[16ch] mx-auto">
              Чотири кроки. <span className="italic text-linen">Нуль</span>{" "}
              метушні.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-[960px] mx-auto">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <div className="border-t border-graphite pt-8">
                <div className="flex items-baseline gap-6 mb-4">
                  <span className="font-display text-[44px] text-linen leading-none">
                    {s.n}
                  </span>
                  <h3 className="font-display text-[28px] text-chalk leading-none">
                    {s.t}
                  </h3>
                </div>
                <p className="text-bone text-[16px] leading-[1.5] font-light max-w-[40ch]">
                  {s.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="py-24 md:py-32 bg-void">
      <div className="mx-auto max-w-[1280px] px-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          <Reveal y={40}>
            <div className="md:col-span-5">
              <div className="editorial-card aspect-[4/5] relative">
                <img
                  src={agentImg.src}
                  alt="Засновник агенції"
                  loading="lazy"
                  width={1280}
                  height={1600}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="meta-caps text-smoke mb-6">— Слово засновника</p>
              <blockquote className="font-display text-[34px] md:text-[48px] leading-[1.15] text-chalk tracking-[-0.03em]">
                «Нерухомість — не квадратні метри. Це{" "}
                <span className="italic text-linen">світло</span>, яке падає на
                стіну вранці, і тиша, яка лишається після гостей».
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <div className="h-px w-12 bg-bone" />
                <div>
                  <div className="text-chalk font-medium text-[15px]">
                    Олексій Долинський
                  </div>
                  <div className="meta-caps text-smoke mt-1">
                    Засновник · 11 років у галузі
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CommercialBanner() {
  return (
    <section className="relative h-[70vh] min-h-[520px] overflow-hidden">
      <motion.img
        src={commercialImg.src}
        alt="Комерційний об'єкт — світло у порожній залі"
        loading="lazy"
        width={1280}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-void/30 to-void" />
      <div className="relative z-10 h-full mx-auto max-w-[1280px] px-5 flex items-end pb-20 md:pb-32">
        <Reveal>
          <div className="max-w-[640px]">
            <p className="meta-caps text-bone mb-6">
              — Комерційна нерухомість
            </p>
            <h2 className="font-display text-[44px] md:text-[72px] leading-[1.05] text-chalk tracking-[-0.04em]">
              Простір, який{" "}
              <span className="italic text-linen">працює</span> на ваш бренд.
            </h2>
            <a href="#contact" className="btn-pill btn-ghost mt-10">
              Запит на підбір →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InvertedCTA() {
  return (
    <section
      id="contact"
      className="bg-linen text-void py-32 md:py-40"
    >
      <div className="mx-auto max-w-[720px] px-5 text-center">
        <Reveal>
          <p className="meta-caps text-void/60 mb-8">— Наступний крок</p>
          <h2 className="font-display text-[48px] md:text-[88px] leading-[1.0] tracking-[-0.045em] text-void">
            Розкажіть, який дім ви <span className="italic">бачите</span>.
          </h2>
          <p className="mt-8 text-[18px] leading-[1.5] text-void/70 max-w-[480px] mx-auto font-light">
            Залиште контакт — зателефонуємо протягом дня. Без анкет, без
            розсилок, без шуму.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            className="mt-12 flex flex-col sm:flex-row gap-3 max-w-[520px] mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="tel"
              required
              placeholder="+380 ..."
              aria-label="Номер телефону"
              className="flex-1 bg-transparent border border-void/30 rounded-full px-6 py-4 text-void placeholder-void/40 outline-none focus:border-void transition-colors"
            />
            <button
              type="submit"
              className="btn-pill bg-void text-chalk hover:bg-void/85"
            >
              Надіслати →
            </button>
          </form>
          <p className="meta-caps text-void/50 mt-6">
            або напишіть на hello@noir.estate
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-void border-t border-graphite pt-20 pb-10">
      <div className="mx-auto max-w-[1280px] px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[20px] font-normal lowercase text-chalk">
                noir
              </span>
              <span className="flex gap-[3px] ml-1">
                <span className="block w-[2px] h-[14px] bg-chalk" />
                <span className="block w-[2px] h-[14px] bg-chalk" />
                <span className="block w-[2px] h-[14px] bg-chalk" />
              </span>
            </div>
            <p className="text-bone text-[15px] leading-[1.5] font-light max-w-[36ch]">
              Кінематографічна агенція нерухомості. Київ · Львів · Одеса ·
              Узбережжя.
            </p>
          </div>
          {[
            {
              h: "Навігація",
              l: ["Об'єкти", "Послуги", "Про нас", "Журнал"],
            },
            {
              h: "Контакти",
              l: [
                "+380 44 000 00 00",
                "hello@noir.estate",
                "Київ, вул. Хрещатик 22",
              ],
            },
          ].map((col) => (
            <div key={col.h}>
              <p className="meta-caps text-smoke mb-5">{col.h}</p>
              <ul className="space-y-3">
                {col.l.map((it) => (
                  <li key={it}>
                    <a
                      href="#"
                      className="text-chalk/80 hover:text-chalk text-[14px] font-light transition-colors"
                    >
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-graphite pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="meta-caps text-smoke">
            © 2026 NOIR Estate. Всі права захищені.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Telegram", "LinkedIn"].map((s) => (
              <a
                key={s}
                href="#"
                className="meta-caps text-smoke hover:text-chalk transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="bg-void min-h-screen">
      <Hero />
      <Marquee />
      <Objects />
      <Stats />
      <Process />
      <Founder />
      <CommercialBanner />
      <InvertedCTA />
      <Footer />
    </main>
  );
}