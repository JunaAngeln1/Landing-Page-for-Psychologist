import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'María González',
      age: 28,
      text: 'La terapia con Laura me ayudó a entender que no necesito luchar contra mi ansiedad, sino aprender a vivir con ella. Su enfoque con ACT cambió completamente mi perspectiva.',
      rating: 5
    },
    {
      name: 'Carlos Rodríguez',
      age: 35,
      text: 'Después de años sintiéndome perdido, Laura me ayudó a reconectar con mis valores más profundos. Ahora tengo claridad sobre lo que realmente importa en mi vida.',
      rating: 5
    },
    {
      name: 'Ana Martínez',
      age: 42,
      text: 'El proceso terapéutico con Laura fue transformador. Su calidez y profesionalismo crearon un espacio seguro donde pude explorar mis emociones sin juicio.',
      rating: 5
    },
    {
      name: 'Luis Fernández',
      age: 24,
      text: 'Como adolescente al inicio del proceso, Laura supo adaptarse a mi ritmo y necesidades. Las sesiones familiares también fueron muy valiosas para mejorar la comunicación en casa.',
      rating: 5
    },
    {
      name: 'Patricia Silva',
      age: 39,
      text: 'La flexibilidad de tener sesiones online fue perfecta para mi agenda. Laura logró mantener la misma calidad y cercanía a través de la pantalla.',
      rating: 5
    },
    {
      name: 'David López',
      age: 31,
      text: 'Las técnicas de mindfulness que aprendí con Laura me han ayudado no solo en terapia, sino en mi día a día. He desarrollado una relación más sana con mis pensamientos.',
      rating: 5
    }
  ];

  return (
    <section id="testimonios" className="py-20" style={{ backgroundColor: '#ececea' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: '#8c8a82' }}>
            Testimonios
          </h2>
          <div className="w-16 h-1 mx-auto mb-6" style={{ backgroundColor: '#b1835d' }}></div>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#8c8a82' }}>
            Las experiencias de quienes han encontrado bienestar emocional 
            a través de la terapia ACT.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg h-full" style={{ backgroundColor: 'white' }}>
              <CardContent className="p-6 h-full flex flex-col">
                <div className="flex items-center justify-center mb-4">
                  <Quote size={32} style={{ color: '#b1835d' }} />
                </div>
                
                <div className="flex-grow">
                  <p className="text-center mb-6 italic" style={{ color: '#8c8a82' }}>
                    "{testimonial.text}"
                  </p>
                </div>

                <div className="text-center space-y-2">
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#b1835d" style={{ color: '#b1835d' }} />
                    ))}
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: '#8c8a82' }}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm" style={{ color: '#b2a99f' }}>
                      {testimonial.age} años
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg" style={{ color: '#8c8a82' }}>
            <em>*Los testimonios han sido anonimizados para proteger la confidencialidad de los pacientes</em>
          </p>
        </div>
      </div>
    </section>
  );
}