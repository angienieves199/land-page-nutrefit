'use client';

import { useState } from 'react';
import Link from 'next/link';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Section } from '@/components/Section';
import { ScrollReveal } from '@/components/ScrollReveal';

/**
 * Landing PRO Nutrefit - Mobile first, alta conversión
 * Estructura: Hero → Problema → Solución → Beneficios → Social Proof → Cómo funciona → FAQ → CTA Final
 */

export default function NutrefitLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: '¿Es 100% natural?',
      a: 'Sí. Nutrefit está formulado con ingredientes de origen natural. Siempre recomendamos leer la etiqueta antes de consumir.',
    },
    {
      q: '¿Necesito hacer ejercicio para ver resultados?',
      a: 'El ejercicio puede potenciar los resultados, pero Nutrefit está diseñado para apoyar tu bienestar de forma independiente. Los hábitos saludables suman.',
    },
    {
      q: '¿Cuándo puedo notar cambios?',
      a: 'Los resultados varían según cada persona, su estilo de vida y su organismo. Muchas personas reportan cambios en semanas; otras pueden tardar más.',
    },
    {
      q: '¿Da taquicardia o nerviosismo?',
      a: 'Nutrefit está libre de estimulantes fuertes y está formulado para darte energía sin taquicardia ni palpitaciones.',
    },
    {
      q: '¿Quiénes deben consultar antes de tomarlo?',
      a: 'Si estás embarazada, en lactancia, tomas medicación o tienes alguna condición de salud, consulta con un profesional de la salud antes de consumir cualquier suplemento.',
    },
    {
      q: '¿Cómo se toma?',
      a: 'Sigue las indicaciones del envase. Es importante mantener una rutina constante y acompañar con hábitos saludables para mejores resultados.',
    },
  ];

  return (
    <>
      {/* ========== 1) STICKY HEADER ========== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="#hero" className="font-display font-bold text-xl text-nutrefit-orange">
            NUTREFIT
          </Link>
          <WhatsAppButton variant="primary" size="sm" ariaLabel="Comprar por WhatsApp">
            Comprar
          </WhatsAppButton>
        </div>
      </header>

      <main className="pt-16">
        {/* ========== 2) HERO PREMIUM ========== */}
        <section id="hero" className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-4 bg-nutrefit-cream overflow-hidden">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:gap-12">
            {/* Contenido */}
            <div className="flex-1">
              <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight mb-4">
                Controla la ansiedad por comer
                <br />
                <span className="text-nutrefit-orange">y cuida tu peso de forma natural</span>
              </h1>
              <p className="text-lg text-gray-600 mb-6 max-w-xl">
                Nutrefit es un suplemento natural en cápsulas que te apoya a lograr tu mejor versión.
                <br />
                Sin sufrimiento. Sin estimulantes fuertes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <WhatsAppButton variant="primary" size="lg" ariaLabel="Comprar Nutrefit por WhatsApp">
                  Quiero comprar Nutrefit
                </WhatsAppButton>
                <Link
                  href="#beneficios"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full border-2 border-gray-300 text-gray-700 hover:border-nutrefit-orange hover:text-nutrefit-orange transition-colors"
                >
                  Ver beneficios
                </Link>
              </div>
              <p className="text-sm text-gray-500">Respuesta rápida por WhatsApp</p>
              {/* Chips */}
              <div className="flex flex-wrap gap-2 mt-6">
                {['100% natural', 'Sin estimulantes fuertes', 'Control de ansiedad'].map((chip) => (
                  <span
                    key={chip}
                    className="px-4 py-2 rounded-full bg-white/80 text-gray-700 text-sm font-medium shadow-sm"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              {/* Card confianza */}
              <div className="mt-8 p-4 rounded-2xl bg-white/60 shadow-sm border border-gray-100">
                <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                  <span className="flex items-center gap-2">✓ +2500 seguidores</span>
                  <span className="flex items-center gap-2">✓ Testimonios reales</span>
                  <span className="flex items-center gap-2">✓ Envíos a todo el país</span>
                </div>
              </div>
            </div>
            {/* Imagen producto placeholder */}
            <div className="flex-1 flex justify-center mt-10 md:mt-0">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-nutrefit-orange-light to-nutrefit-orange flex flex-col items-center justify-center text-white shadow-xl">
                <span className="text-6xl md:text-7xl mb-2">💊</span>
                <p className="font-display font-semibold">Nutrefit</p>
                <p className="text-sm opacity-90">Envase cápsulas</p>
              </div>
            </div>
          </div>
        </section>

        {/* ========== 3) ¿TE PASA ESTO? (Problema) ========== */}
        <Section id="problema" bg="white">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-center text-gray-900 mb-12">
              ¿Te pasa esto?
            </h2>
            <ul className="space-y-4 max-w-2xl mx-auto">
              {[
                'Comés por ansiedad, no por hambre real',
                'Probaste dietas y nada te funcionó a largo plazo',
                'Te sentís cansada y sin energía',
                'Querés bajar de peso pero sin pasar hambre',
                'Buscás algo natural, sin químicos agresivos',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-nutrefit-orange/20 text-nutrefit-orange flex items-center justify-center text-sm">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </Section>

        {/* ========== 4) POR QUÉ NUTREFIT (Solución) ========== */}
        <Section id="solucion" bg="cream">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-center text-gray-900 mb-12">
              Por qué Nutrefit
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Natural y suave', desc: 'Fórmula con ingredientes de origen natural, libre de estimulantes fuertes.' },
                { title: 'Apoya el control del apetito', desc: 'Puede ayudarte a manejar la ansiedad por comer y comer con más consciencia.' },
                { title: 'Fácil de sostener', desc: 'Cápsulas sencillas de tomar. Una rutina que encaja en tu día.' },
              ].map((col, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
                  <h3 className="font-display font-bold text-lg text-nutrefit-orange mb-3">{col.title}</h3>
                  <p className="text-gray-600">{col.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Section>

        {/* ========== 5) BENEFICIOS ========== */}
        <Section id="beneficios" bg="white">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-center text-gray-900 mb-12">
              Beneficios que pueden acompañarte
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '🍃', title: 'Control de ansiedad', desc: 'Apoya a manejar el impulso de comer por emociones' },
                { icon: '⚡', title: 'Metabolismo', desc: 'Puede contribuir a acelerar tu metabolismo' },
                { icon: '📏', title: 'Reduce medidas', desc: 'Puede ayudar a reducir medidas con hábitos saludables' },
                { icon: '💪', title: 'Tonificación', desc: 'Puede acompañar tu proceso de tonificación' },
                { icon: '✨', title: 'Energía sin taquicardia', desc: 'Sin nerviosismo ni palpitaciones' },
                { icon: '🌿', title: 'Libre de estimulantes fuertes', desc: 'Suave con tu cuerpo' },
              ].map((b, i) => (
                <div key={i} className="p-6 rounded-2xl bg-nutrefit-cream border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-2xl mb-3 block">{b.icon}</span>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{b.title}</h3>
                  <p className="text-gray-600 text-sm">{b.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Section>

        {/* ========== 6) SOCIAL PROOF ========== */}
        <Section id="testimonios" bg="cream">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-center text-gray-900 mb-12">
              Lo que dicen quienes lo prueban
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { name: 'María', result: 'Bajé 6kg en 3 meses', text: 'La ansiedad bajó un montón. Me siento más liviana y con energía.' },
                { name: 'Carla', result: 'Más energía, sin taquicardia', text: 'Por fin algo natural que no me da nervios. Lo recomiendo.' },
                { name: 'Sofía', result: 'Menos ansiedad por comer', text: 'En 6 semanas empecé a notar cambios. Fácil de tomar.' },
              ].map((t, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-display font-bold text-nutrefit-orange">{t.name}</span>
                    <span className="text-sm text-gray-500">— {t.result}</span>
                  </div>
                  <p className="text-gray-600 text-sm italic">&quot;{t.text}&quot;</p>
                </div>
              ))}
            </div>
            {/* Antes / Después placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100">
              <div className="grid grid-cols-2">
                <div className="aspect-[3/4] bg-gray-200 flex flex-col items-center justify-center text-gray-500 p-4">
                  <span className="text-4xl mb-2">📷</span>
                  <p className="font-medium">Antes</p>
                  <p className="text-xs">Resultados varían</p>
                </div>
                <div className="aspect-[3/4] bg-gray-100 flex flex-col items-center justify-center text-gray-500 p-4">
                  <span className="text-4xl mb-2">📷</span>
                  <p className="font-medium">Después</p>
                  <p className="text-xs">Resultados varían</p>
                </div>
              </div>
              <p className="text-center text-xs text-gray-400 py-2 bg-white">
                Los resultados pueden variar según cada persona
              </p>
            </div>
          </ScrollReveal>
        </Section>

        {/* ========== 7) CÓMO FUNCIONA ========== */}
        <Section id="como-funciona" bg="white">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-center text-gray-900 mb-12">
              Cómo se toma / Cómo funciona
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: 1, title: 'Tomá Nutrefit diariamente', desc: 'Seguí las indicaciones del envase' },
                { step: 2, title: 'Controlás mejor el apetito', desc: 'Menos ansiedad, más claridad' },
                { step: 3, title: 'Comés con más consciencia', desc: 'Elegís mejor, te sentís más liviana' },
                { step: 4, title: 'Resultados con el tiempo', desc: 'Cada cuerpo es diferente' },
              ].map((s) => (
                <div key={s.step} className="text-center p-6 rounded-2xl bg-nutrefit-cream border border-gray-100">
                  <span className="inline-flex w-10 h-10 rounded-full bg-nutrefit-orange text-white font-bold items-center justify-center mb-4">
                    {s.step}
                  </span>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Section>

        {/* ========== 8) FAQ ========== */}
        <Section id="faq" bg="cream">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-center text-gray-900 mb-12">
              Preguntas frecuentes
            </h2>
            <div className="max-w-2xl mx-auto space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-6 py-4 text-left font-semibold text-gray-900 flex justify-between items-center"
                    aria-expanded={openFaq === i}
                  >
                    {faq.q}
                    <span className="text-nutrefit-orange text-xl">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-4 text-gray-600 text-sm">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Section>

        {/* ========== 9) CTA FINAL ========== */}
        <Section id="cta-final" bg="orange">
          <ScrollReveal>
            <div className="text-center text-white">
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-4">
                ¿Lista para dar el primer paso?
              </h2>
              <p className="text-white/90 mb-8 max-w-xl mx-auto">
                Escribinos por WhatsApp. Te respondemos con info de precio, envío y cómo se toma.
              </p>
              <WhatsAppButton
                variant="light"
                size="lg"
                ariaLabel="Comprar Nutrefit por WhatsApp"
              >
                Quiero comprar Nutrefit
              </WhatsAppButton>
              <p className="text-sm text-white/80 mt-4">Respuesta rápida por WhatsApp</p>
            </div>
          </ScrollReveal>
        </Section>

        {/* ========== ENVÍOS / PAGOS ========== */}
        <Section id="envios" bg="white">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-gray-600">
              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl">📦</span>
                <span className="text-sm font-medium">Envíos a todo el país</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl">💳</span>
                <span className="text-sm font-medium">Múltiples medios de pago</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl">✓</span>
                <span className="text-sm font-medium">Compra segura</span>
              </div>
            </div>
          </ScrollReveal>
        </Section>

        {/* ========== 10) FOOTER ========== */}
        <footer className="bg-gray-900 text-white py-12 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <p className="font-display font-bold text-xl text-nutrefit-orange mb-4">NUTREFIT</p>
            <p className="text-sm text-gray-400 mb-4">
              Suplemento natural · Control de ansiedad · Bienestar
            </p>
            <div className="flex justify-center gap-6 mb-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                Facebook
              </a>
            </div>
            <p className="text-xs text-gray-500 max-w-xl mx-auto">
              Los resultados pueden variar. Este producto no está destinado a diagnosticar, tratar, curar o prevenir ninguna enfermedad. Consulte con un profesional de la salud antes de consumir.
            </p>
          </div>
        </footer>

        {/* ========== BOTÓN FLOTANTE WHATSAPP ========== */}
        <div className="fixed bottom-6 right-6 z-50">
          <WhatsAppButton variant="floating" size="md" ariaLabel="Contactar por WhatsApp">
            Escribinos
          </WhatsAppButton>
        </div>
      </main>
    </>
  );
}
