import { BookOpen, Scissors, Palette, TrendingUp, Users, Star, Briefcase, Crown } from 'lucide-react';

export default function Curriculum() {
  const modules = [
    {
      icon: BookOpen,
      title: 'Fundamentos Profissionais',
      topics: ['Visagismo e análise capilar', 'Colorimetria avançada', 'Química do cabelo'],
    },
    {
      icon: Scissors,
      title: 'Técnicas de Corte',
      topics: ['Cortes estruturados', 'Cortes modernos e tendências', 'Acabamento impecável'],
    },
    {
      icon: Palette,
      title: 'Coloração Premium',
      topics: ['Mechas 3D e Balayage', 'Loiros perfeitos', 'Correção de cor'],
    },
    {
      icon: Star,
      title: 'Tratamentos Capilares',
      topics: ['Cronograma capilar', 'Reconstrução profunda', 'Blindagem e botox'],
    },
    {
      icon: TrendingUp,
      title: 'Precificação Estratégica',
      topics: ['Como calcular seus preços', 'Valor percebido', 'Pacotes e combos'],
    },
    {
      icon: Users,
      title: 'Atendimento Premium',
      topics: ['Experiência do cliente', 'Fidelização', 'Indicações automáticas'],
    },
    {
      icon: Briefcase,
      title: 'Marketing para Salões',
      topics: ['Instagram estratégico', 'Captação de clientes', 'Presença digital'],
    },
    {
      icon: Crown,
      title: 'Mentalidade de Sucesso',
      topics: ['Posicionamento de autoridade', 'Gestão do tempo', 'Crescimento sustentável'],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            O Que Você Vai Aprender
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Um método completo dividido em 8 módulos estratégicos que cobrem desde
            técnicas avançadas até gestão do seu negócio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-rose-50 rounded-2xl p-6 border-2 border-rose-100 hover:border-rose-300 hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <module.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{module.title}</h3>
              <ul className="space-y-2">
                {module.topics.map((topic, idx) => (
                  <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                    <span className="text-rose-600 mt-1">•</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-amber-50 to-rose-50 rounded-3xl p-8">
          <p className="text-xl font-semibold text-gray-900">
            + de <span className="text-rose-600 text-3xl">150 aulas práticas</span> em vídeo de alta qualidade
          </p>
        </div>
      </div>
    </section>
  );
}
