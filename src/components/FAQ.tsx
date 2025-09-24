import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      question: '¿Las terapias son confidenciales?',
      answer: 'Absolutamente. La confidencialidad es uno de los pilares fundamentales de la práctica psicológica. Todo lo que compartimos en sesión está protegido por el secreto profesional, según lo establecido en el código de ética profesional. Solo en casos excepcionales donde existe riesgo para tu seguridad o la de terceros, y siempre con tu conocimiento, se podría romper esta confidencialidad.'
    },
    {
      question: '¿Atiendes con seguro médico?',
      answer: 'Actualmente trabajo de forma particular, por lo que los pagos se realizan directamente. Sin embargo, puedo proporcionarte la documentación necesaria (facturas y certificados) para que puedas gestionar el reembolso con tu seguro médico o EPS, dependiendo de tu póliza específica. Te recomiendo consultar con tu aseguradora sobre la cobertura de servicios psicológicos particulares.'
    },
    {
      question: '¿Cómo sé si necesito terapia?',
      answer: 'Es una excelente pregunta. Podrías beneficiarte de terapia si experimentas: dificultades emocionales persistentes (ansiedad, tristeza, estrés), problemas en tus relaciones, sensación de estar "atascado" en la vida, patrones de comportamiento que te limitan, o simplemente deseas crecer personal y emocionalmente. No necesitas estar en crisis para buscar ayuda - la terapia también es valiosa para el crecimiento personal y la prevención.'
    },
    {
      question: '¿Qué es la Terapia de Aceptación y Compromiso (ACT)?',
      answer: 'ACT es una terapia de tercera generación basada en evidencia científica que se enfoca en desarrollar flexibilidad psicológica. En lugar de eliminar el malestar emocional, te ayuda a relacionarte de manera diferente con tus pensamientos y emociones difíciles, mientras te comprometes con acciones que reflejen tus valores más profundos. Incluye técnicas de mindfulness y aceptación.'
    },
    {
      question: '¿Cuánto dura el proceso terapéutico?',
      answer: 'La duración varía según cada persona y sus objetivos. Algunos pacientes experimentan mejorías significativas en pocas sesiones, mientras otros prefieren un proceso más extenso. Generalmente, evaluamos el progreso cada 4-6 sesiones y ajustamos el plan según tus necesidades. Mi compromiso es trabajar al ritmo que sea más beneficioso para ti.'
    },
    {
      question: '¿Qué diferencia hay entre terapia presencial y online?',
      answer: 'Ambas modalidades son igualmente efectivas. La terapia online ofrece mayor flexibilidad y comodidad, especialmente útil si tienes limitaciones de tiempo o movilidad. La presencial permite una conexión más directa. En ambos casos, mantengo los mismos estándares de profesionalismo, confidencialidad y calidad terapéutica.'
    },
    {
      question: '¿Trabajas con adolescentes?',
      answer: 'Sí, tengo experiencia especializada en terapia con adolescentes. El proceso incluye sesiones individuales con el adolescente y, cuando es necesario y beneficioso, sesiones familiares para mejorar la comunicación y el ambiente familiar. Siempre respeto la autonomía del adolescente y trabajo colaborativamente con la familia.'
    },
    {
      question: '¿Cómo puedo agendar una cita?',
      answer: 'Puedes contactarme a través de WhatsApp, email o redes sociales. Te responderé lo antes posible para coordinar una primera cita. En este primer encuentro evaluaremos tus necesidades y objetivos, y podrás conocer más sobre mi enfoque terapéutico para asegurarte de que es el adecuado para ti.'
    }
  ];

  return (
    <section className="py-20" style={{ backgroundColor: 'white' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: '#8c8a82' }}>
            Preguntas Frecuentes
          </h2>
          <div className="w-16 h-1 mx-auto mb-6" style={{ backgroundColor: '#b1835d' }}></div>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#8c8a82' }}>
            Resuelve tus dudas sobre el proceso terapéutico y mi enfoque profesional.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border rounded-lg px-6 shadow-sm"
              style={{ backgroundColor: '#ececea', borderColor: '#ccc7c2' }}
            >
              <AccordionTrigger 
                className="text-left hover:no-underline py-6"
                style={{ color: '#8c8a82' }}
              >
                <span className="text-lg pr-4">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent 
                className="pb-6 text-base leading-relaxed"
                style={{ color: '#8c8a82' }}
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-lg" style={{ color: '#8c8a82' }}>
            ¿Tienes alguna otra pregunta? 
            <button 
              onClick={() => {
                const element = document.querySelector('#contacto');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="ml-1 underline hover:opacity-80 transition-opacity"
              style={{ color: '#b1835d' }}
            >
              Contáctame directamente
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}