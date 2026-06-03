import { MessageCircle } from 'lucide-react'
import { getGeneralWhatsAppLink } from '../utils/whatsapp'

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={getGeneralWhatsAppLink()}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-50 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-petrol-700 to-health-600 text-white shadow-[0_18px_42px_rgba(12,48,56,0.32)] transition duration-300 hover:-translate-y-1"
      aria-label="Cotizar por WhatsApp"
    >
      <MessageCircle size={27} />
    </a>
  )
}
