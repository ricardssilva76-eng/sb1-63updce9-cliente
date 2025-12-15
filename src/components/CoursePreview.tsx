import { Play, Clock, Video, Download } from 'lucide-react';

export default function CoursePreview() {
  const features = [
    { icon: Video, text: '+150 aulas em vídeo HD' },
    { icon: Clock, text: 'Acesso vitalício à plataforma' },
    { icon: Download, text: 'Material complementar para download' },
    { icon: Play, text: 'Assista de qualquer dispositivo' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Veja Como Funciona o Curso
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Plataforma 100% online com aulas práticas e didáticas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gray-900">
              <img
                src="https://images.pexels.com/photos/3992871/pexels-photo-3992871.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Prévia do curso"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-600 flex items-center justify-center hover:scale-110 transition-transform shadow-2xl">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </button>
              </div>
            </div>
            <p className="text-center mt-4 text-gray-600 font-medium">
              Assista uma aula gratuita
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Aprenda no Seu Ritmo, De Onde Estiver
            </h3>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-rose-600 font-bold text-xl">1</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Aulas Práticas e Detalhadas</h4>
                  <p className="text-gray-600">
                    Vídeos em alta qualidade mostrando cada técnica passo a passo, com
                    ângulos perfeitos e explicações claras.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-rose-600 font-bold text-xl">2</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Material de Apoio</h4>
                  <p className="text-gray-600">
                    PDFs, apostilas e guias práticos para você consultar sempre que precisar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-rose-600 font-bold text-xl">3</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Acesso Vitalício</h4>
                  <p className="text-gray-600">
                    Assista quantas vezes quiser, para sempre. Sem mensalidades ou taxas extras.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gradient-to-r from-rose-50 to-amber-50 rounded-xl p-4"
                >
                  <feature.icon className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  <span className="text-gray-900 font-medium text-sm">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
