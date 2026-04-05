/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Star, CircleArrowRight, Target, TrendingUp, ShieldCheck, Wallet, PieChart, Bell, PiggyBank, Menu, X } from "lucide-react";
import logo from "./assets/logo.png";
import stepsImg from "./assets/steps-mobile.png";


export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden font-inter bg-black text-white">
      {/* Navbar Container */}
      <div className="fixed top-[30px] left-0 right-0 z-50 flex justify-center px-4">
        <motion.nav 
          initial={false}
          animate={{
            backgroundColor: scrolled || isMenuOpen ? "rgba(20, 20, 20, 0.9)" : "rgba(255, 255, 255, 0)",
            backdropFilter: scrolled || isMenuOpen ? "blur(40px)" : "blur(0px)",
            paddingLeft: scrolled ? "1.5rem" : "1rem",
            paddingRight: scrolled ? "1.5rem" : "1rem",
            width: isMenuOpen ? "100%" : "auto",
            maxWidth: isMenuOpen ? "calc(100vw - 2rem)" : "fit-content",
            borderRadius: isMenuOpen ? "32px" : "24px",
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="px-6 py-3 flex flex-col md:flex-row items-center gap-4 md:gap-8 border-none overflow-hidden"
        >
          <div className="w-full md:w-auto flex items-center justify-between gap-8">
            <div className="font-fustat text-2xl tracking-tight text-white flex items-center gap-2">
              <div className="w-10 h-10 flex items-center justify-center relative group overflow-hidden">
                <img src={logo} alt="Logo" className="w-full h-full object-contain relative z-10" />
              </div>
              AhorraYa
            </div>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <AnimatePresence>
            {(isMenuOpen || !window.matchMedia("(max-width: 768px)").matches) && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={`${isMenuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row items-center gap-6 md:gap-8 text-sm font-medium text-slate-300 w-full md:w-auto pb-4 md:pb-0`}
              >
                <a href="#testimonials" className="invisible hidden md:block hover:text-white transition-colors">Comunidad</a>
                <a href="#features" onClick={() => setIsMenuOpen(false)} className="hover:text-white transition-colors">Características</a>
                <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="hover:text-white transition-colors">Cómo funciona</a>
                <a href="#pricing" className="invisible hidden md:block hover:text-white transition-colors">Precios</a>
                <a 
                  href="https://metas-app-eight.vercel.app/"
                  className="glass-button px-6 py-2 rounded-xl text-sm font-medium text-white flex items-center gap-2 cursor-pointer transition-all w-full md:w-auto justify-center"
                >
                  Empezar <ArrowRight size={16} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>

      {/* Main Hero Section */}
      <main className="max-w-[1600px] mx-auto px-6 pt-32 md:pt-48 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start lg:pr-12"
          >
            {/* Social Proof Badge - NO BORDER, NO BACKGROUND */}
            <div className="flex items-center gap-2 px-0 py-2 mb-8">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#FF801E" color="#FF801E" />
                ))}
              </div>
              <span className="text-xs font-medium text-slate-300">
                La app #1 de ahorro elegida por +50,000 usuarios
              </span>
            </div>

            {/* Headline - PINYON SCRIPT */}
            <h1 className="font-fustat text-5xl md:text-[84px] leading-[1.1] md:leading-[1] tracking-[-2px] md:tracking-[-3px] text-white mb-8 max-w-[1.2em] lg:max-w-none">
              Tu futuro financiero,<br />
              <span className="font-['Pinyon_Script'] font-normal text-[#F0934F] px-2">bajo tu control.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-[22px] text-slate-400 tracking-[-0.5px] max-w-[640px] mb-12 leading-relaxed">
              Alcanza tus metas de ahorro sin esfuerzo. Automatiza tus finanzas, visualiza tu progreso y construye el patrimonio que siempre soñaste.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="https://metas-app-eight.vercel.app/"
                whileHover={{ 
                  background: "linear-gradient(135deg, #FF6B4E 0%, #FF9A4D 100%)",
                }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-10 py-5 rounded-[20px] text-black font-bold text-xl border border-white/20 transition-colors cursor-pointer"
                style={{ background: "linear-gradient(135deg, #74C7B8 0%, #32A882 100%)" }}
              >
                Crea tu primera meta
                <CircleArrowRight size={24} className="text-black" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Content - Mux Video Iframe */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end w-full"
          >
            <div className="relative w-full max-w-[1000px] aspect-video overflow-hidden rounded-[80px] pointer-events-none">
              <iframe
                src="https://player.mux.com/010260101vaqNdf6PwTmUSNJUFyYlSPjpc4XpnYjst5bgW4?autoplay=true&muted=true&loop=true&controls=false"
                className="w-full h-full scale-[1.05] origin-center"
                style={{ border: 'none', aspectRatio: '16/9' }}
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
              ></iframe>
              <div className="absolute inset-0 bg-transparent" />
            </div>
          </motion.div>
        </div>
      </main>

      {/* Features Section */}
      <motion.section 
        id="features" 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[1600px] mx-auto px-6 py-32 relative z-10"
      >
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-fustat text-3xl md:text-6xl tracking-tight mb-6">Diseñado para tu éxito</h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">Todo lo que necesitas para que ahorrar sea tan natural como gastar.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            delay={0}
            icon={
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <TrendingUp size={32} style={{ color: '#F0934F' }} />
              </motion.div>
            }
            title="Ahorro Inteligente"
            description="Algoritmos que analizan tus gastos y separan lo justo para que no lo sientas."
          />
          <FeatureCard 
            delay={0.2}
            icon={
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <ShieldCheck size={32} style={{ color: '#F0934F' }} />
              </motion.div>
            }
            title="Seguridad Bancaria"
            description="Tus fondos están protegidos con encriptación de grado militar y respaldo institucional."
          />
          <FeatureCard 
            delay={0.4}
            icon={
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <PieChart size={32} style={{ color: '#F0934F' }} />
              </motion.div>
            }
            title="Visualización Clara"
            description="Gráficos intuitivos que te muestran exactamente cuánto te falta para tu meta."
          />
        </div>
      </motion.section>

      {/* How it works */}
      <motion.section 
        id="how-it-works" 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[1600px] mx-auto px-6 py-32 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full flex items-center justify-center lg:justify-center"
            >
              <img src={stepsImg} alt="Mobile App Preview" className="w-full max-w-[350px] h-auto object-contain" />
            </motion.div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-fustat text-3xl md:text-6xl tracking-tight mb-12">Tres pasos hacia tu libertad</h2>
            <div className="space-y-10 md:space-y-12">
              <Step delay={0} number="01" title="Define tu meta" description="¿Un viaje? ¿Un fondo de emergencia? Tú pones el objetivo y el plazo." />
              <Step delay={0.2} number="02" title="Conecta tus cuentas" description="Sincronización segura con tus bancos para automatizar el proceso." />
              <Step delay={0.4} number="03" title="Relájate y observa" description="Mira cómo tus ahorros crecen día a día sin que tengas que mover un dedo." />
            </div>
          </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[1600px] mx-auto px-6 py-40 text-center relative z-10"
      >
        <div className="glass-card p-8 md:p-16 rounded-[32px] md:border-none">
          <h2 className="font-fustat text-4xl md:text-7xl tracking-tight mb-6 md:mb-8">¿Listo para empezar?</h2>
          <p className="text-slate-400 text-lg md:text-2xl mb-10 md:mb-12 max-w-3xl mx-auto">Únete a miles de personas que ya están transformando su relación con el dinero.</p>
          <motion.a
            href="https://metas-app-eight.vercel.app/"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-button px-8 md:px-12 py-4 md:py-6 rounded-[20px] md:rounded-[24px] text-lg md:text-2xl font-bold text-white inline-block"
          >
            Descargar AhorraYa Gratis
          </motion.a>
        </div>
      </motion.section>

      {/* Footer Logos */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-[1600px] mx-auto px-6 py-20 border-t border-white/10"
      >
        <div className="flex flex-col items-center gap-10">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
            Respaldado por las mejores instituciones financieras
          </p>
          <div className="flex flex-wrap justify-center items-center gap-[60px] md:gap-[100px] opacity-40 grayscale invert">
            <LogoPlaceholder name="FinBank" />
            <LogoPlaceholder name="SecurePay" />
            <LogoPlaceholder name="TrustCap" />
            <LogoPlaceholder name="GlobalInvest" />
            <LogoPlaceholder name="SafeVault" />
          </div>
          <div className="text-slate-600 text-sm mt-10">
            © 2026 AhorraYa. Todos los derechos reservados.
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay = 0 }: { icon: React.ReactNode, title: string, description: string, delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="p-8 md:p-10 transition-all group border border-slate-800 rounded-[32px] bg-transparent hover:border-slate-700"
    >
      <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl md:text-2xl font-fustat font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm md:text-base">{description}</p>
    </motion.div>
  );
}

function Step({ number, title, description, delay = 0 }: { number: string, title: string, description: string, delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="flex gap-8"
    >
      <div className="text-blue-500 font-fustat text-3xl font-bold opacity-50">{number}</div>
      <div>
        <h4 className="text-2xl font-fustat font-bold mb-2">{title}</h4>
        <p className="text-slate-400">{description}</p>
      </div>
    </motion.div>
  );
}

function LogoPlaceholder({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 font-fustat text-xl font-bold text-white">
      <div className="w-8 h-8 bg-white rounded-lg" />
      {name}
    </div>
  );
}
