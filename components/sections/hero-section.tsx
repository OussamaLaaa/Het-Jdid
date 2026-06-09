"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const HeroScene = dynamic(
  () => import("@/components/sections/hero-scene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="h-[340px] w-full rounded-3xl border border-white/10 bg-gradient-to-br from-[#17345e] to-[#0b162b] sm:h-[420px]" />
    ),
  },
);

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isLowSpec, setIsLowSpec] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsLowSpec(mq.matches || Boolean(shouldReduceMotion));
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [shouldReduceMotion]);

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="inline-flex rounded-full border border-brand/40 bg-brand/10 px-4 py-2 text-xs font-semibold text-brand">
            تحويل الطاقة النظيفة إلى نتائج ملموسة
          </span>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            حلول متجددة ذكية لرفع كفاءة الطاقة في مشروعك.
          </h1>
          <p className="max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            نخطط، ننفذ، ونتابع كل نظام طاقي بشكل تفاعلي ودقيق لضمان وفورات مستمرة وأداء مستقر.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="#contact" eventName="hero_primary_cta_click">
              ابدأ مشروعك الآن
            </Button>
            <Button href="#projects" variant="ghost" eventName="hero_secondary_cta_click">
              شاهد أعمالنا
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        >
          {isLowSpec ? (
            <div className="flex h-[340px] w-full items-end rounded-3xl border border-white/10 bg-gradient-to-br from-[#17345e] via-[#10223f] to-[#081224] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:h-[420px]">
              <p className="max-w-[16rem] rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white/90 backdrop-blur">
                نسخة خفيفة للأجهزة المحمولة للحفاظ على سرعة التحميل وتجربة استخدام ممتازة.
              </p>
            </div>
          ) : (
            <HeroScene />
          )}
        </motion.div>
      </Container>
    </section>
  );
}
