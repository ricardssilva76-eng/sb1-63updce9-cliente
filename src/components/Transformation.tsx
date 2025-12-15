import { Check } from 'lucide-react';

export default function Transformation() {
  const transformations = [
    'Agenda lotada com clientes que valorizam seu trabalho',
    'Faturamento multiplicado cobrando o preço justo',
    'Confiança total para executar qualquer técnica',
    'Clientes fiéis que indicam você constantemente',
    'Reconhecimento como referência na sua região',
    'Autonomia financeira e qualidade de vida',
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Imagine Sua Vida Assim:
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              O <strong className="text-rose-600">Método Transformação Capilar</strong> é um
              curso completo que te ensina passo a passo as técnicas mais lucrativas do mercado,
              estratégias de precificação, atendimento premium e como construir uma carteira
              de clientes fiéis.
            </p>

            <div className="space-y-4">
              {transformations.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-rose-600 to-amber-600 flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-lg text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-white rounded-2xl p-6 shadow-lg border-2 border-rose-100">
              <p className="text-lg text-gray-900">
                <strong className="text-rose-600">Este não é apenas um curso técnico.</strong>{' '}
                É uma transformação completa na sua forma de trabalhar, precificar e se posicionar
                no mercado!
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Cabeleireira de sucesso"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-rose-600 to-amber-600 text-white rounded-2xl shadow-xl p-6 max-w-xs">
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="font-medium">Online e Prático</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
