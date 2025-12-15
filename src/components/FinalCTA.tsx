import { ArrowRight, CheckCircle } from 'lucide-react';

export default function FinalCTA() {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-rose-600 via-rose-700 to-amber-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Sua Nova Vida Começa Agora!
          </h2>
          <p className="text-xl sm:text-2xl mb-8 opacity-95 leading-relaxed max-w-3xl mx-auto">
            Você tem duas escolhas: continuar na mesma situação ou dar o primeiro passo
            para a transformação que vai mudar sua vida profissional e financeira para sempre.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20">
            <h3 className="text-2xl font-bold mb-6">Sem o Curso:</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-rose-300 text-2xl mt-1">✗</span>
                <span className="text-lg">Continuar com agenda vazia e renda instável</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-300 text-2xl mt-1">✗</span>
                <span className="text-lg">Perder clientes para a concorrência</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-300 text-2xl mt-1">✗</span>
                <span className="text-lg">Insegurança e falta de confiança técnica</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-300 text-2xl mt-1">✗</span>
                <span className="text-lg">Cobrar preços baixos e ser desvalorizada</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/95 rounded-2xl p-8 border-2 border-white text-gray-900">
            <h3 className="text-2xl font-bold mb-6 text-rose-600">Com o Curso:</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <span className="text-lg">Agenda lotada com clientes fiéis</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <span className="text-lg">Faturamento multiplicado cobrando o justo</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <span className="text-lg">Domínio completo das técnicas premium</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <span className="text-lg">Reconhecimento como profissional de elite</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={scrollToPricing}
            className="inline-flex items-center gap-3 bg-white text-rose-600 hover:bg-gray-100 px-12 py-6 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-white/50 transform hover:scale-105 transition-all duration-200"
          >
            Sim, Quero Transformar Minha Vida Agora!
            <ArrowRight className="w-6 h-6" />
          </button>
          <p className="text-sm mt-6 opacity-90">
            ✓ Acesso imediato • ✓ Garantia de 7 dias • ✓ Parcelamento em até 12x
          </p>
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-xl sm:text-2xl font-semibold leading-relaxed">
            Não deixe o medo ou a dúvida te impedirem de conquistar a vida que você merece.
            Milhares de cabeleireiras já deram esse passo. Agora é a sua vez!
          </p>
        </div>
      </div>
    </section>
  );
}
