import { Check, CreditCard, Lock, Timer } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Pricing() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        }
        if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const included = [
    'Acesso vitalício a todos os 8 módulos',
    '+150 aulas práticas em vídeo HD',
    'Material de apoio completo (PDFs e apostilas)',
    'Certificado de conclusão reconhecido',
    'Atualizações gratuitas do conteúdo',
    'Suporte direto com a equipe',
    'Comunidade exclusiva de alunas',
    'Grupo VIP no WhatsApp',
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Invista na Sua Transformação
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            O investimento que pode multiplicar seu faturamento para sempre
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-rose-600 to-amber-600 rounded-3xl p-1">
            <div className="bg-gray-900 rounded-3xl p-8 sm:p-12">
              <div className="flex flex-col items-center mb-8">
                <div className="inline-flex items-center gap-2 bg-rose-500/20 text-rose-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Timer className="w-4 h-4" />
                  Oferta por Tempo Limitado
                </div>

                <div className="flex gap-4 mb-6">
                  {Object.entries(timeLeft).map(([unit, value]) => (
                    <div key={unit} className="text-center">
                      <div className="bg-gray-800 rounded-xl px-4 py-3 min-w-[70px]">
                        <p className="text-3xl font-bold">{String(value).padStart(2, '0')}</p>
                      </div>
                      <p className="text-xs text-gray-400 mt-2 capitalize">{unit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center mb-8">
                <p className="text-gray-400 line-through text-2xl mb-2">De R$ 1.997,00</p>
                <p className="text-6xl font-bold mb-2">
                  R$ 997<span className="text-2xl">,00</span>
                </p>
                <p className="text-xl text-gray-300 mb-6">
                  ou <strong className="text-white">12x de R$ 97,42</strong> no cartão
                </p>
                <div className="inline-block bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full text-sm font-medium">
                  Economize R$ 1.000 nesta oferta
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {included.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-200">{item}</span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white py-6 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-rose-500/50 transform hover:scale-105 transition-all duration-200 mb-4">
                Garantir Minha Vaga Agora
              </button>

              <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>Pagamento Seguro</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  <span>Todas as Bandeiras</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-amber-50 to-rose-50 rounded-2xl p-6 text-center">
            <p className="text-gray-900 text-lg">
              <strong className="text-rose-600">Pense assim:</strong> se você aumentar seu faturamento
              em apenas R$ 1.000 por mês, em um ano terá ganho R$ 12.000 a mais. O curso se paga
              no primeiro mês!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
