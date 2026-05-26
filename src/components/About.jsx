import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image side with decorative element */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full lg:w-1/2"
          >
            <div className="relative z-10 aspect-[4/5] overflow-hidden shadow-2xl">
              <img 
                src="/mdl.jpg" 
                alt="Modelo Absoluta" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Gold Box */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-[10px] border-brand-gold/20 -z-0 hidden md:block"></div>
          </motion.div>

          {/* Text side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-brand-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Nossa Essência</span>
            <h2 className="text-4xl md:text-5xl font-heading text-brand-brown mb-8 leading-tight italic">
              Curadoria de Estilo e <br /> Elegância Atemporal
            </h2>
            <div className="space-y-6 text-brand-brown/70 font-body leading-relaxed text-lg">
              <p>
                Se você está buscando uma loja de roupas em São Sebastião do Paraíso que realmente entregue estilo, qualidade e preço justo, a <strong>Absoluta Modas</strong> é o seu destino certo.
              </p>
              <p>
                Localizada na Rua Pimenta de Pádua, 1885 - Lagoinha, a loja se tornou referência para quem procura roupas femininas modernas, look do dia atualizado e as principais tendências da moda. Aqui você encontra moda feminina casual, moda evangélica, vestidos elegantes, conjuntos e peças versáteis para qualquer ocasião.
              </p>
              <p>
                A Absoluta se destaca pelo atendimento personalizado e pela curadoria de peças que valorizam cada estilo. Seja para renovar o guarda-roupa ou encontrar o visual ideal para um momento especial, estamos prontos para te atender com o melhor da moda em São Sebastião do Paraíso.
              </p>
            </div>
            
            <div className="mt-12 flex gap-12">
              <div>
                <span className="block text-3xl font-heading text-brand-brown italic">10+</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Anos de História</span>
              </div>
              <div>
                <span className="block text-3xl font-heading text-brand-brown italic">5k+</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Clientes Felizes</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
