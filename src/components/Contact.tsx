import { MessageCircle, Mail, Instagram, Facebook, MapPin, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export default function Contact() {
  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      description: 'Respuesta rápida para agendar citas',
      contact: '+57 300 123 4567',
      action: 'Enviar mensaje',
      link: 'https://wa.me/573001234567'
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'Para consultas detalladas',
      contact: 'laura.maldonado@email.com',
      action: 'Enviar email',
      link: 'mailto:laura.maldonado@email.com'
    },
    {
      icon: Instagram,
      title: 'Instagram',
      description: 'Contenido sobre bienestar emocional',
      contact: '@dra.lauramaldonado',
      action: 'Seguir',
      link: 'https://instagram.com/dra.lauramaldonado'
    },
    {
      icon: Facebook,
      title: 'Facebook',
      description: 'Comunidad y recursos',
      contact: 'Dra. Laura Maldonado',
      action: 'Visitar página',
      link: 'https://facebook.com/dra.lauramaldonado'
    }
  ];

  const scheduleInfo = [
    {
      icon: Clock,
      title: 'Horarios de Atención',
      details: [
        'Lunes a Viernes: 8:00 AM - 6:00 PM',
        'Sábados: 9:00 AM - 2:00 PM',
        'Domingos: No atención'
      ]
    },
    {
      icon: MapPin,
      title: 'Ubicación del Consultorio',
      details: [
        'La dirección exacta se comparte',
        'con pacientes que agenden cita',
        'para garantizar privacidad'
      ]
    }
  ];

  return (
    <section id="contacto" className="py-20" style={{ backgroundColor: '#ececea' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: '#8c8a82' }}>
            Contacto
          </h2>
          <div className="w-16 h-1 mx-auto mb-6" style={{ backgroundColor: '#b1835d' }}></div>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#8c8a82' }}>
            Estoy aquí para acompañarte en tu proceso de bienestar emocional. 
            Contáctame para agendar tu primera cita.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6">
              {contactMethods.map((method, index) => (
                <Card key={index} className="border-0 shadow-lg" style={{ backgroundColor: 'white' }}>
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#ececea' }}>
                      <method.icon size={32} style={{ color: '#b1835d' }} />
                    </div>
                    <CardTitle className="text-xl mb-2" style={{ color: '#8c8a82' }}>
                      {method.title}
                    </CardTitle>
                    <p className="text-sm" style={{ color: '#b2a99f' }}>
                      {method.description}
                    </p>
                  </CardHeader>
                  <CardContent className="text-center space-y-4">
                    <p className="text-lg" style={{ color: '#8c8a82' }}>
                      {method.contact}
                    </p>
                    <Button 
                      asChild
                      className="w-full"
                      style={{ 
                        backgroundColor: '#b1835d', 
                        color: 'white',
                        border: 'none'
                      }}
                    >
                      <a href={method.link} target="_blank" rel="noopener noreferrer">
                        {method.action}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {scheduleInfo.map((info, index) => (
              <Card key={index} className="border-0 shadow-lg" style={{ backgroundColor: 'white' }}>
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#ececea' }}>
                    <info.icon size={32} style={{ color: '#b1835d' }} />
                  </div>
                  <CardTitle className="text-lg" style={{ color: '#8c8a82' }}>
                    {info.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-center text-sm" style={{ color: '#8c8a82' }}>
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center p-8 rounded-2xl" style={{ backgroundColor: 'white' }}>
          <h3 className="text-2xl mb-4" style={{ color: '#8c8a82' }}>
            ¿Listo para comenzar tu proceso terapéutico?
          </h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto" style={{ color: '#8c8a82' }}>
            El primer paso hacia el bienestar emocional es decidir buscar ayuda. 
            Estoy aquí para acompañarte en este camino de crecimiento personal.
          </p>
          <Button 
            asChild
            className="px-8 py-3 text-lg"
            style={{ 
              backgroundColor: '#b1835d', 
              color: 'white',
              border: 'none'
            }}
          >
            <a href="https://wa.me/573001234567" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} className="mr-2" />
              Agendar Primera Cita
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}