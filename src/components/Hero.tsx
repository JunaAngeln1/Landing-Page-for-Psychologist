import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Hero() {
  const handleScheduleClick = () => {
    const element = document.querySelector('#contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResourceClick = () => {
    const element = document.querySelector('#recursos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="min-h-screen flex items-center" style={{ backgroundColor: '#ececea' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight" style={{ color: '#8c8a82' }}>
                12 años ayudando a adolescentes y adultos a gestionar sus emociones
              </h1>
              <p className="text-xl md:text-2xl" style={{ color: '#b1835d' }}>
                desde la Terapia de Aceptación y Compromiso (ACT)
              </p>
            </div>
            
            <p className="text-lg" style={{ color: '#8c8a82' }}>
              Psicóloga certificada especializada en terapias de tercera generación, 
              ayudando a personas a encontrar bienestar emocional y vivir una vida 
              más plena y auténtica.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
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
              <Button 
                onClick={handleResourceClick}
                variant="outline"
                className="px-8 py-3 text-lg"
                style={{ 
                  borderColor: '#b1835d', 
                  color: '#b1835d',
                  backgroundColor: 'transparent'
                }}
              >
                Descargar Recurso Gratuito
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-full overflow-hidden mx-auto lg:mx-0 max-w-md">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758273240403-052b3c99f636?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBzeWNob2xvZ2lzdCUyMHRoZXJhcGlzdHxlbnwxfHx8fDE3NTg2NzY2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dra. Laura Valeria Maldonado - Psicóloga"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full" style={{ backgroundColor: '#ccc7c2' }}></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full" style={{ backgroundColor: '#b2a99f' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}