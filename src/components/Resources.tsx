import { useState } from 'react';
import { BookOpen, Play, Download, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

export default function Resources() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    interests: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí normalmente enviarías los datos a un servidor
    toast.success('¡Gracias! Te enviaremos los recursos gratuitos a tu email.');
    setFormData({ name: '', age: '', email: '', interests: '' });
  };

  const resources = [
    {
      icon: BookOpen,
      title: 'Guía "Ansiedad: una guía práctica"',
      description: 'Aprende a vivir con la ansiedad desde la perspectiva de ACT. Una guía completa con ejercicios prácticos y técnicas de mindfulness.',
      price: '$60.000',
      type: 'premium'
    },
    {
      icon: Play,
      title: 'Videos de Meditación',
      description: 'Serie de videos gratuitos con meditaciones guiadas para gestión emocional y reducción del estrés.',
      price: 'Gratuito',
      type: 'free'
    },
    {
      icon: Play,
      title: 'Audios de Mindfulness',
      description: 'Colección de audios para practicar mindfulness en tu día a día, perfectos para principiantes.',
      price: 'Gratuito',
      type: 'free'
    }
  ];

  return (
    <section id="recursos" className="py-20" style={{ backgroundColor: 'white' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: '#8c8a82' }}>
            Recursos y Guías
          </h2>
          <div className="w-16 h-1 mx-auto mb-6" style={{ backgroundColor: '#b1835d' }}></div>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#8c8a82' }}>
            Herramientas y contenido especializado para apoyar tu bienestar emocional 
            y crecimiento personal.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {resources.map((resource, index) => (
            <Card key={index} className="border-0 shadow-lg" style={{ backgroundColor: '#ececea' }}>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'white' }}>
                  <resource.icon size={32} style={{ color: '#b1835d' }} />
                </div>
                <CardTitle className="text-xl mb-2" style={{ color: '#8c8a82' }}>
                  {resource.title}
                </CardTitle>
                <div className="text-lg" style={{ color: resource.type === 'free' ? '#b1835d' : '#8c8a82' }}>
                  {resource.price}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p style={{ color: '#8c8a82' }}>
                  {resource.description}
                </p>
                <Button 
                  className="w-full"
                  variant={resource.type === 'free' ? 'default' : 'outline'}
                  style={resource.type === 'free' ? { 
                    backgroundColor: '#b1835d', 
                    color: 'white',
                    border: 'none'
                  } : {
                    borderColor: '#b1835d', 
                    color: '#b1835d',
                    backgroundColor: 'transparent'
                  }}
                >
                  <Download size={16} className="mr-2" />
                  {resource.type === 'free' ? 'Descargar Gratis' : 'Comprar Guía'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-0 shadow-lg" style={{ backgroundColor: '#ececea' }}>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl mb-2" style={{ color: '#8c8a82' }}>
                Recibe Recursos Gratuitos
              </CardTitle>
              <p style={{ color: '#8c8a82' }}>
                Completa el formulario y recibe contenido exclusivo sobre bienestar emocional
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" style={{ color: '#8c8a82' }}>Nombre</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-white border-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age" style={{ color: '#8c8a82' }}>Edad</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      required
                      className="bg-white border-0"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" style={{ color: '#8c8a82' }}>Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white border-0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interests" style={{ color: '#8c8a82' }}>Intereses</Label>
                  <Select value={formData.interests} onValueChange={(value) => setFormData({ ...formData, interests: value })}>
                    <SelectTrigger className="bg-white border-0">
                      <SelectValue placeholder="Selecciona tu principal interés" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ansiedad">Gestión de Ansiedad</SelectItem>
                      <SelectItem value="estres">Manejo del Estrés</SelectItem>
                      <SelectItem value="autoestima">Desarrollo de Autoestima</SelectItem>
                      <SelectItem value="relaciones">Mejora de Relaciones</SelectItem>
                      <SelectItem value="mindfulness">Práctica de Mindfulness</SelectItem>
                      <SelectItem value="crecimiento">Crecimiento Personal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  className="w-full text-lg py-3"
                  style={{ 
                    backgroundColor: '#b1835d', 
                    color: 'white',
                    border: 'none'
                  }}
                >
                  <Mail size={16} className="mr-2" />
                  Enviar y Recibir Recursos
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}