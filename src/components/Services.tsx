import { Clock, Users, Monitor, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export default function Services() {
  const services = [
    {
      icon: Users,
      title: 'Terapia Individual Adultos',
      duration: '50 minutos',
      price: '$150.000',
      description: 'Sesiones individuales enfocadas en el desarrollo de flexibilidad psicológica y bienestar emocional usando Terapia de Aceptación y Compromiso (ACT).',
      features: [
        'Enfoque en valores personales',
        'Técnicas de mindfulness',
        'Gestión de ansiedad y estrés',
        'Desarrollo de habilidades de afrontamiento'
      ]
    },
    {
      icon: Users,
      title: 'Terapia Adolescentes',
      duration: '50 minutos',
      price: '$150.000',
      description: 'Terapia especializada para adolescentes que incluye sesiones con padres cuando es necesario para un abordaje integral.',
      features: [
        'Sesiones individuales con el adolescente',
        'Sesiones familiares cuando es necesario',
        'Desarrollo de identidad y autoestima',
        'Manejo de emociones difíciles'
      ]
    }
  ];

  const modalities = [
    {
      icon: MapPin,
      title: 'Presencial',
      description: 'Sesiones en consultorio en ambiente cálido y confidencial'
    },
    {
      icon: Monitor,
      title: 'Online',
      description: 'Terapia virtual desde la comodidad de tu hogar'
    }
  ];

  const handleScheduleClick = () => {
    const element = document.querySelector('#contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="servicios" className="py-20" style={{ backgroundColor: '#ececea' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: '#8c8a82' }}>
            Servicios
          </h2>
          <div className="w-16 h-1 mx-auto mb-6" style={{ backgroundColor: '#b1835d' }}></div>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#8c8a82' }}>
            Ofrezco terapia individualizada basada en evidencia científica, 
            adaptada a las necesidades específicas de cada persona.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="border-0 shadow-lg" style={{ backgroundColor: 'white' }}>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#ececea' }}>
                  <service.icon size={32} style={{ color: '#b1835d' }} />
                </div>
                <CardTitle className="text-2xl mb-2" style={{ color: '#8c8a82' }}>
                  {service.title}
                </CardTitle>
                <div className="flex items-center justify-center gap-4 text-sm" style={{ color: '#b2a99f' }}>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{service.duration}</span>
                  </div>
                  <div className="text-2xl" style={{ color: '#b1835d' }}>
                    {service.price}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p style={{ color: '#8c8a82' }}>
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2" style={{ color: '#8c8a82' }}>
                      <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#b1835d' }}></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl mb-8" style={{ color: '#8c8a82' }}>
            Modalidades Disponibles
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {modalities.map((modality, index) => (
              <div key={index} className="flex items-center gap-4 p-6 rounded-xl" style={{ backgroundColor: 'white' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#ececea' }}>
                  <modality.icon size={24} style={{ color: '#b1835d' }} />
                </div>
                <div className="text-left">
                  <h4 className="text-lg mb-1" style={{ color: '#8c8a82' }}>
                    {modality.title}
                  </h4>
                  <p className="text-sm" style={{ color: '#b2a99f' }}>
                    {modality.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button 
            onClick={handleScheduleClick}
            className="px-8 py-3 text-lg"
            style={{ 
              backgroundColor: '#b1835d', 
              color: 'white',
              border: 'none'
            }}
          >
            Agendar Cita
          </Button>
        </div>
      </div>
    </section>
  );
}