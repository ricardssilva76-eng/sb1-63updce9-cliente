import { Gift, BookOpen, Users, FileText, Zap } from 'lucide-react';

export default function Bonuses() {
  const bonuses = [
    {
      icon: BookOpen,
      title: 'E-book: Guia Completo de Produtos',
      value: 'R$ 97',
      description: 'Lista completa dos melhores produtos profissionais, onde comprar e como usar cada um.',
    },
    {
      icon: Users,
      title: 'Acesso ao Grupo VIP',
      value: 'R$ 147',
      description: 'Comunidade exclusiva no WhatsApp com outras alunas para networking e troca de experiências.',
    },
    {
      icon: FileText,
      title: 'Templates de Precificação',
      value: 'R$ 67',
      description: 'Planilhas prontas para calcular seus preços e aumentar sua margem de lucro.',
    },
    {
      icon: Zap,
      title: 'Aulas Bônus: Instagram para Cabeleireiras',
      value: 'R$ 197',
      description: 'Como usar o Instagram para atrair clientes todos os dias sem gastar com anúncios.',
    },
    {
      icon: Gift,
      title: 'Kit de Artes Prontas para Redes Sociais',
      value: 'R$ 87',
      description: 'Templates editáveis de posts, stories e destaques para você usar no seu perfil.',
    },
  ];

  const totalValue = bonuses.reduce((acc, bonus) => {
    return acc + parseInt(bonus.value.replace('R$ ', ''));
  }, 0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Gift className="w-4 h-4" />
            Bônus Exclusivos
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Presentes Especiais Para Você
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Além do curso completo, você recebe gratuitamente estes bônus incríveis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {bonuses.map((bonus, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-2xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all hover:shadow-xl group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <bonus.icon className="w-7 h-7 text-white" />
                </div>
                <div className="bg-white px-3 py-1 rounded-full">
                  <span className="text-amber-600 font-bold text-sm">{bonus.value}</span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{bonus.title}</h3>
              <p className="text-gray-600 leading-relaxed">{bonus.description}</p>
            </div>
          ))}

          <div className="bg-gradient-to-r from-rose-600 to-amber-600 rounded-2xl p-6 text-white flex flex-col items-center justify-center text-center">
            <Gift className="w-12 h-12 mb-4" />
            <p className="text-lg font-semibold mb-2">Valor Total dos Bônus</p>
            <p className="text-5xl font-bold">R$ {totalValue}</p>
            <p className="text-sm mt-4 opacity-90">Você recebe TUDO isso gratuitamente!</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 sm:p-12 text-center text-white">
          <p className="text-2xl sm:text-3xl font-bold mb-4">
            Curso Completo + R$ {totalValue} em Bônus = Transformação Garantida
          </p>
          <p className="text-xl opacity-95 mb-6">
            Tudo isso por apenas R$ 997 ou 12x de R$ 97,42
          </p>
          <button className="bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-2xl hover:shadow-rose-500/50 transform hover:scale-105 transition-all duration-200">
            Quero Garantir Minha Vaga e os Bônus
          </button>
        </div>
      </div>
    </section>
  );
}
