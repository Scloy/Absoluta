import React from 'react';
import { Quote } from 'lucide-react';

const SocialProof = () => {
  const reviews = [
    { name: "Mariana Silva", text: "Qualidade impecável e atendimento maravilhoso. Amei meu look!" },
    { name: "Ricardo Santos", text: "A linha Golfe Class é fantástica. Muito conforto e elegância." },
    { name: "Ana Paula", text: "Minha loja favorita em São Sebastião do Paraíso. Super recomendo!" }
  ];

  return (
    <section className="bg-brand-brown py-16 text-brand-pearl">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center justify-center">
          {reviews.map((review, index) => (
            <div key={index} className="flex flex-col items-center text-center max-w-sm">
              <Quote className="text-brand-gold mb-4 opacity-50" size={32} />
              <p className="text-lg font-body font-light italic mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-gold">
                {review.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
