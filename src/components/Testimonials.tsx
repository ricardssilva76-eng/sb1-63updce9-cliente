import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Ana Paula Costa',
      location: 'São Paulo, SP',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'Antes do curso, eu ganhava no máximo R$ 2.000 por mês. Hoje, apenas 4 meses depois, meu faturamento passou de R$ 8.000! Aprendi a cobrar o valor justo e atrair clientes que realmente valorizam meu trabalho.',
      result: 'Faturamento de R$ 2k para R$ 8k',
    },
    {
      name: 'Juliana Mendes',
      location: 'Belo Horizonte, MG',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'Eu tinha medo de fazer colorações e mechas. Depois do curso, me especializei em loiros e balayage e hoje sou referência na minha cidade. Minha agenda está sempre lotada com 2 semanas de antecedência!',
      result: 'Agenda lotada com antecedência',
    },
    {
      name: 'Carla Rodrigues',
      location: 'Rio de Janeiro, RJ',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'O módulo de atendimento premium mudou tudo! Aprendi a criar uma experiência incrível para minhas clientes. Hoje, 80% dos meus novos clientes vêm por indicação. Não preciso mais ficar correndo atrás!',
      result: '80% de clientes por indicação',
    },
    {
      name: 'Fernanda Oliveira',
      location: 'Curitiba, PR',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'Trabalhava em salão ganhando pouco e estava pensando em desistir. O curso me deu a confiança e o conhecimento para abrir meu próprio espaço. Hoje tenho minha clientela e ganho 3x mais!',
      result: 'Triplicou o faturamento',
    },
    {
      name: 'Patrícia Lima',
      location: 'Salvador, BA',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'As técnicas de colorimetria são incríveis! Aprendi a fazer correções que antes eu recusava por medo. Agora cobro premium nesses serviços e as clientes saem maravilhadas. Valeu cada centavo!',
      result: 'Dominou serviços premium',
    },
    {
      name: 'Beatriz Santos',
      location: 'Brasília, DF',
      image: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'Este curso não ensina só técnicas, ensina a ter mentalidade de empreendedora de sucesso. Mudei completamente minha forma de trabalhar e me posicionar. Hoje me vejo como uma profissional de alto nível!',
      result: 'Transformação de mentalidade',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Histórias de Sucesso Reais
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Veja o que alunas como você conquistaram depois de aplicar o método
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <Quote className="w-8 h-8 text-rose-200 mb-2" />
              <p className="text-gray-700 leading-relaxed mb-4 italic">
                {testimonial.text}
              </p>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-semibold text-rose-600">
                  {testimonial.result}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Avaliação média das alunas:
          </p>
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-3xl font-bold text-gray-900">
            4.9/5.0 <span className="text-lg text-gray-600 font-normal">(1.247 avaliações)</span>
          </p>
        </div>
      </div>
    </section>
  );
}
