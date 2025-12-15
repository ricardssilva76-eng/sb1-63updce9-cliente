import { Award, Users, BookOpen, Star } from 'lucide-react';

export default function Instructor() {
  const credentials = [
    { icon: Award, text: '15 anos de experiência' },
    { icon: Users, text: '+3.500 alunas formadas' },
    { icon: BookOpen, text: 'Especialista em colorimetria' },
    { icon: Star, text: 'Reconhecida nacionalmente' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Quem Vai Te Ensinar
          </h2>
          <p className="text-xl text-gray-600">
            Conheça a profissional que vai transformar sua carreira
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Instrutora especialista"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-rose-600 to-amber-600 text-white rounded-2xl shadow-xl p-6">
              <p className="text-3xl font-bold">15+</p>
              <p className="font-medium">Anos de Experiência</p>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Mariana Silva
            </h3>
            <p className="text-lg text-rose-600 font-semibold mb-6">
              Cabeleireira Especialista e Mentora de Negócios
            </p>

            <div className="space-y-4 mb-8">
              <p className="text-gray-700 leading-relaxed">
                Comecei minha jornada trabalhando em casa com uma tesoura emprestada e
                agenda vazia. Sei exatamente como é a frustração de trabalhar muito e
                ganhar pouco.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Hoje, depois de 15 anos de experiência, especializações internacionais
                e atendendo uma carteira premium de clientes, criei este método completo
                para compartilhar tudo que aprendi e te mostrar o caminho mais rápido
                para o sucesso.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Já treinei mais de 3.500 cabeleireiras em todo Brasil, e agora é a
                sua vez de transformar sua vida profissional e financeira!
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {credentials.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gradient-to-r from-rose-50 to-amber-50 rounded-xl p-4"
                >
                  <item.icon className="w-6 h-6 text-rose-600 flex-shrink-0" />
                  <span className="text-gray-900 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
