import { DollarSign, Calendar, Heart, Award, TrendingUp, Sparkles } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Dobre Seu Faturamento',
      description: 'Aprenda a cobrar o preço justo e atrair clientes que valorizam qualidade.',
      color: 'from-emerald-600 to-teal-600',
    },
    {
      icon: Calendar,
      title: 'Agenda Sempre Cheia',
      description: 'Estratégias comprovadas de captação e fidelização de clientes.',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Heart,
      title: 'Clientes Apaixonados',
      description: 'Crie experiências memoráveis que geram indicações automáticas.',
      color: 'from-rose-600 to-pink-600',
    },
    {
      icon: Award,
      title: 'Seja Referência',
      description: 'Posicione-se como autoridade e especialista na sua região.',
      color: 'from-amber-600 to-orange-600',
    },
    {
      icon: TrendingUp,
      title: 'Crescimento Sustentável',
      description: 'Construa um negócio sólido com resultados previsíveis e escaláveis.',
      color: 'from-violet-600 to-purple-600',
    },
    {
      icon: Sparkles,
      title: 'Transformação Total',
      description: 'Mude sua vida financeira e conquiste a liberdade que sempre sonhou.',
      color: 'from-fuchsia-600 to-pink-600',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Resultados Reais Que Você Vai Conquistar
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            Não estamos falando apenas de técnicas. Estamos falando de
            <strong className="text-rose-400"> transformação de vida!</strong>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-rose-500 transition-all group"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${benefit.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
              <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-rose-600 to-amber-600 rounded-3xl p-8 sm:p-12 text-center">
          <p className="text-2xl sm:text-3xl font-bold mb-4">
            Alunas do curso relatam aumento médio de 180% no faturamento nos primeiros 90 dias
          </p>
          <p className="text-lg opacity-95">
            Imagine o que isso significa para a sua vida e para o futuro da sua família...
          </p>
        </div>
      </div>
    </section>
  );
}
