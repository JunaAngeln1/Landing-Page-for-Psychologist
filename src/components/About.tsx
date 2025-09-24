import { CheckCircle, Heart, Users, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Confianza',
      description: 'Un espacio seguro donde puedes ser completamente auténtico'
    },
    {
      icon: Users,
      title: 'Cercanía',
      description: 'Acompañamiento empático en tu proceso de crecimiento personal'
    },
    {
      icon: CheckCircle,
      title: 'Humanidad',
      description: 'Comprensión profunda de las experiencias humanas complejas'
    },
    {
      icon: Award,
      title: 'Profesionalismo',
      description: 'Enfoque basado en evidencia y mejores prácticas terapéuticas'
    }
  ];

  return (
    <section id="sobre-mi" className="py-20" style={{ backgroundColor: 'white' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl" style={{ color: '#8c8a82' }}>
                Sobre mí
              </h2>
              <div className="w-16 h-1" style={{ backgroundColor: '#b1835d' }}></div>
            </div>

            <div className="space-y-6">
              <p className="text-lg" style={{ color: '#8c8a82' }}>
                Soy <strong>Laura Valeria Maldonado Ramírez</strong>, psicóloga certificada con 
                <strong> Tarjeta Profesional No. 145200</strong> y más de <strong>12 años de experiencia</strong> 
                ayudando a adolescentes y adultos a encontrar bienestar emocional.
              </p>

              <p className="text-lg" style={{ color: '#8c8a82' }}>
                Me especializo en <strong>Terapia de Aceptación y Compromiso (ACT)</strong>, 
                una terapia de tercera generación que se enfoca en la aceptación, 
                el compromiso con valores personales y el mindfulness.
              </p>

              <p className="text-lg" style={{ color: '#8c8a82' }}>
                Mi enfoque terapéutico está basado en ayudarte a desarrollar flexibilidad 
                psicológica, vivir de acuerdo con tus valores más profundos y crear 
                una vida rica y significativa, incluso en presencia de dificultades emocionales.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 p-2 rounded-lg" style={{ backgroundColor: '#ececea' }}>
                    <value.icon size={24} style={{ color: '#b1835d' }} />
                  </div>
                  <div>
                    <h3 className="text-lg mb-1" style={{ color: '#8c8a82' }}>
                      {value.title}
                    </h3>
                    <p className="text-sm" style={{ color: '#b2a99f' }}>
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden mx-auto lg:mx-0 max-w-md">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1653213096273-ca9718a64c63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVyYXB5JTIwc2Vzc2lvbiUyMG1pbmRmdWxuZXNzJTIwbWVkaXRhdGlvbnxlbnwxfHx8fDE3NTg2NzY2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Terapia y mindfulness"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl" style={{ backgroundColor: '#ccc7c2' }}></div>
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full" style={{ backgroundColor: '#b1835d' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}