import { AlertCircle, TrendingDown, Clock, Frown } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      icon: TrendingDown,
      title: 'Faturamento Baixo',
      description: 'Trabalhando muito, mas ganhando pouco. Os preços baixos atraem clientes errados e desvalorizam seu trabalho.',
    },
    {
      icon: Clock,
      title: 'Agenda Vazia',
      description: 'Esperando o telefone tocar, vendo as contas chegarem e sem saber como atrair mais clientes.',
    },
    {
      icon: Frown,
      title: 'Insegurança Técnica',
      description: 'Medo de errar, falta de conhecimento em técnicas avançadas e clientes pedindo serviços que você não sabe fazer.',
    },
    {
      icon: AlertCircle,
      title: 'Sem Diferencial',
      description: 'Fazendo o mesmo que todo mundo, competindo só por preço e não sendo vista como referência.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Você Se Identifica Com Alguma Dessas Situações?
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Sabemos como é frustrante trabalhar tanto e não ver os resultados que você merece.
            A boa notícia? <strong className="text-rose-600">Isso tem solução!</strong>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-rose-50 rounded-2xl p-6 border-2 border-gray-100 hover:border-rose-200 transition-all"
            >
              <problem.icon className="w-12 h-12 text-rose-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-3">{problem.title}</h3>
              <p className="text-gray-600 leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-rose-600 to-amber-600 rounded-3xl p-8 sm:p-12 text-center text-white">
          <p className="text-2xl sm:text-3xl font-bold mb-4">
            Se você quer mudar de vida profissional e financeira...
          </p>
          <p className="text-xl opacity-95">
            Está na hora de aprender com quem já percorreu esse caminho e sabe exatamente como te levar lá!
          </p>
        </div>
      </div>
    </section>
  );
}
