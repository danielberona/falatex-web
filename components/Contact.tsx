'use client';
import { motion } from 'framer-motion';
import { PiWhatsappLogoFill, PiEnvelope, PiMapPin } from 'react-icons/pi';

const whatsappNumber = '573000000000'; // TODO: replace with actual number
const message = encodeURIComponent('Hola, quisiera solicitar una cotizacion de manufactura textil.');

export default function Contact() {
  return (
    <section id="contacto" className="bg-surface border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-text tracking-tight mb-4">
              Trabajemos juntos
            </h2>
            <p className="text-text-muted leading-relaxed mb-10 max-w-[440px]">
              Cuéntenos sobre su proyecto. Respondemos en menos de 24 horas con una propuesta adaptada a su volumen y especificaciones.
            </p>

            <div className="flex flex-col gap-5">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-xl font-medium text-sm hover:bg-[#1eb558] transition-colors w-fit"
              >
                <PiWhatsappLogoFill size={20} />
                Escribir por WhatsApp
              </a>

              <div className="flex items-center gap-3 text-text-muted text-sm">
                <PiEnvelope size={18} className="text-accent shrink-0" />
                <span>contacto@falatex.com</span>
              </div>

              <div className="flex items-center gap-3 text-text-muted text-sm">
                <PiMapPin size={18} className="text-accent shrink-0" />
                <span>Colombia - Cobertura nacional</span>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nombre" className="text-xs font-medium text-text-muted uppercase tracking-wide">
                Nombre
              </label>
              <input
                id="nombre"
                type="text"
                placeholder="Su nombre completo"
                className="bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="empresa" className="text-xs font-medium text-text-muted uppercase tracking-wide">
                Empresa
              </label>
              <input
                id="empresa"
                type="text"
                placeholder="Nombre de su marca o empresa"
                className="bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-medium text-text-muted uppercase tracking-wide">
                Correo electronico
              </label>
              <input
                id="email"
                type="email"
                placeholder="correo@empresa.com"
                className="bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="mensaje" className="text-xs font-medium text-text-muted uppercase tracking-wide">
                Descripcion del proyecto
              </label>
              <textarea
                id="mensaje"
                rows={4}
                placeholder="Tipo de prenda, volumen estimado, plazos de entrega..."
                className="bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 bg-accent text-white px-6 py-3.5 rounded-lg font-medium text-sm hover:bg-accent-dim transition-colors active:scale-[0.98] w-full"
            >
              Enviar solicitud
            </button>
          </motion.form>
        </div>
      </div>

      {/* Footer strip */}
      <div className="border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <span>Falatex SAS - Manufactura Textil</span>
          <span>Colombia - Todos los derechos reservados</span>
        </div>
      </div>
    </section>
  );
}
