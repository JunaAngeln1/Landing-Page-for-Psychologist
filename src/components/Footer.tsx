import { Instagram, Facebook, Mail, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    {
      icon: Instagram,
      name: 'Instagram',
      href: 'https://instagram.com/dra.lauramaldonado'
    },
    {
      icon: Facebook,
      name: 'Facebook',
      href: 'https://facebook.com/dra.lauramaldonado'
    },
    {
      icon: Mail,
      name: 'Email',
      href: 'mailto:laura.maldonado@email.com'
    },
    {
      icon: MessageCircle,
      name: 'WhatsApp',
      href: 'https://wa.me/573001234567'
    }
  ];

  const legalLinks = [
    { name: 'Política de Privacidad', href: '#privacy' },
    { name: 'Términos y Condiciones', href: '#terms' },
    { name: 'Aviso Legal', href: '#legal' }
  ];

  return (
    <footer className="py-12" style={{ backgroundColor: '#8c8a82' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Información de contacto */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium" style={{ color: '#ececea' }}>
              Dra. Laura Valeria Maldonado
            </h3>
            <p className="text-sm" style={{ color: '#ccc7c2' }}>
              Psicóloga especializada en Terapias de Tercera Generación (ACT)
            </p>
            <p className="text-sm" style={{ color: '#ccc7c2' }}>
              Tarjeta Profesional No. 145200
            </p>
            <p className="text-sm" style={{ color: '#ccc7c2' }}>
              12 años de experiencia ayudando a adolescentes y adultos
            </p>
          </div>

          {/* Redes sociales */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium" style={{ color: '#ececea' }}>
              Sígueme
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: '#b1835d' }}
                  aria-label={social.name}
                >
                  <social.icon size={20} style={{ color: 'white' }} />
                </a>
              ))}
            </div>
          </div>

          {/* Información importante */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium" style={{ color: '#ececea' }}>
              Importante
            </h3>
            <div className="space-y-2 text-sm">
              <p style={{ color: '#ccc7c2' }}>
                • Todas las sesiones son confidenciales
              </p>
              <p style={{ color: '#ccc7c2' }}>
                • Modalidad presencial y online
              </p>
              <p style={{ color: '#ccc7c2' }}>
                • La dirección se comparte al agendar cita
              </p>
            </div>
          </div>
        </div>

        {/* Separador */}
        <div className="border-t border-opacity-30 pt-8" style={{ borderColor: '#ccc7c2' }}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Enlaces legales */}
            <div className="flex flex-wrap gap-6 text-sm">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="hover:opacity-80 transition-opacity"
                  style={{ color: '#ccc7c2' }}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm" style={{ color: '#ccc7c2' }}>
              <span>© 2024 Dra. Laura Valeria Maldonado. Hecho con</span>
              <Heart size={14} fill="#b1835d" style={{ color: '#b1835d' }} />
              <span>para tu bienestar emocional</span>
            </div>
          </div>
        </div>

        {/* Nota adicional */}
        <div className="mt-6 text-center">
          <p className="text-xs" style={{ color: '#b2a99f' }}>
            Esta página web es con fines informativos. Para recibir atención psicológica profesional, 
            es necesario agendar una cita. Los testimonios han sido modificados para proteger la privacidad de los pacientes.
          </p>
        </div>
      </div>
    </footer>
  );
}