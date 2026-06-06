import { PiWhatsappLogoFill } from 'react-icons/pi';

const whatsappNumber = '573000000000'; // TODO: replace with actual number
const message = encodeURIComponent('Hola, estoy interesado en los servicios de Falatex.');

export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1eb558] text-white rounded-full p-4 shadow-lg transition-transform hover:scale-105 active:scale-95"
    >
      <PiWhatsappLogoFill size={24} />
    </a>
  );
}
