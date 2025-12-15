import { Shield, CheckCircle, Clock } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 sm:p-12 border-2 border-emerald-200">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 flex items-center justify-center mb-6">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Garantia Incondicional de 7 Dias
              </h2>
              <p className="text-xl text-gray-700 max-w-2xl">
                Sua satisfação é nossa prioridade. Por isso, oferecemos garantia total!
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Sem Riscos</h3>
                <p className="text-gray-600">
                  Você pode testar o curso completo por 7 dias
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Decisão Tranquila</h3>
                <p className="text-gray-600">
                  Tenha tempo para avaliar todo o conteúdo
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">100% do Seu Dinheiro</h3>
                <p className="text-gray-600">
                  Devolução total sem perguntas
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-emerald-200">
              <p className="text-gray-900 text-lg leading-relaxed">
                <strong className="text-emerald-600">Como funciona:</strong> Faça sua inscrição agora e
                tenha acesso completo ao curso por 7 dias. Se por qualquer motivo você não estiver
                satisfeita, basta enviar um e-mail para nosso suporte e devolvemos 100% do seu
                investimento. Simples assim!
              </p>
            </div>

            <div className="mt-8 text-center">
              <p className="text-2xl font-bold text-gray-900">
                O risco é todo nosso. A transformação é toda sua!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
