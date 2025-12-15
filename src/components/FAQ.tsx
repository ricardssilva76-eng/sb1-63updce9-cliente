import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Como funciona o acesso ao curso?',
      answer: 'Após a confirmação do pagamento, você recebe imediatamente no seu e-mail os dados de acesso à plataforma. O acesso é vitalício e você pode assistir de qualquer dispositivo (computador, tablet ou celular).',
    },
    {
      question: 'Preciso de experiência prévia?',
      answer: 'Não! O curso é completo e atende desde iniciantes até profissionais que querem se especializar. Começamos do básico e avançamos até técnicas premium, com explicações detalhadas em cada etapa.',
    },
    {
      question: 'Quanto tempo tenho para concluir o curso?',
      answer: 'Você tem acesso vitalício! Pode estudar no seu ritmo, pausar e revisar quantas vezes precisar. A maioria das alunas conclui em 2-3 meses estudando algumas horas por semana.',
    },
    {
      question: 'O certificado é reconhecido?',
      answer: 'Sim! Ao concluir o curso, você recebe um certificado digital de conclusão que pode ser impresso e usado para comprovar sua qualificação profissional.',
    },
    {
      question: 'E se eu não gostar do curso?',
      answer: 'Você tem 7 dias de garantia incondicional. Se não ficar satisfeita por qualquer motivo, basta solicitar o reembolso e devolvemos 100% do seu investimento, sem perguntas.',
    },
    {
      question: 'Terei suporte durante o curso?',
      answer: 'Sim! Você terá acesso ao suporte por e-mail e também ao grupo exclusivo no WhatsApp onde pode tirar dúvidas e trocar experiências com outras alunas e com a equipe de instrutoras.',
    },
    {
      question: 'Posso parcelar o pagamento?',
      answer: 'Sim! Você pode parcelar em até 12x no cartão de crédito. Também aceitamos pagamento via PIX ou boleto (à vista) com desconto especial.',
    },
    {
      question: 'As aulas são ao vivo?',
      answer: 'As aulas são gravadas em alta qualidade, o que permite você assistir quando e onde quiser, pausar, voltar e rever quantas vezes precisar. Isso é muito melhor que aulas ao vivo!',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-rose-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-600">
            Tire suas dúvidas antes de começar sua transformação
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden border-2 border-gray-100 hover:border-rose-200 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-bold text-gray-900 text-lg pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-rose-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-white rounded-2xl p-8 shadow-lg">
          <p className="text-lg text-gray-900 mb-4">
            Ainda tem dúvidas?
          </p>
          <a
            href="mailto:contato@cursocabeleireiras.com"
            className="text-rose-600 font-semibold hover:text-rose-700 text-lg"
          >
            Entre em contato: contato@cursocabeleireiras.com
          </a>
        </div>
      </div>
    </section>
  );
}
