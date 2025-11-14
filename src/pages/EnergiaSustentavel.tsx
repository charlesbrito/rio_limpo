import { motion } from "framer-motion";
import {Zap, Sun, Wind, Waves, Battery} from 'lucide-react';

const EnergiaSustentavel = () => {
  const energySources = [
    {
      icon: Sun,
      title: "Energia Solar",
      description: "Captação da luz do sol através de painéis fotovoltaicos para geração de eletricidade",
      color: "bg-yellow-500",
      image: "https://images.pexels.com/photos/371900/pexels-photo-371900.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: Wind,
      title: "Energia Eólica",
      description: "Aproveitamento da força dos ventos através de turbinas para produção de energia limpa",
      color: "bg-cyan-500",
      image: "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: Waves,
      title: "Energia Hidrelétrica",
      description: "Geração de energia através do movimento da água em rios e quedas d'água",
      color: "bg-blue-500",
      image: "https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center w-20 h-20 bg-amber-500 rounded-full mb-6"
          >
            <Zap className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">Energia Sustentável</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Fontes renováveis de energia são a chave para um futuro sustentável e limpo
          </p>
        </div>

        {/* Main Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Energia renovável"
            className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"
          />
        </motion.div>

        {/* Info Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">O Que é Energia Sustentável?</h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
            Energia sustentável refere-se a fontes de energia renováveis que não se esgotam e causam menor impacto 
            ambiental. Diferentemente dos combustíveis fósseis como petróleo, carvão e gás natural, as energias 
            renováveis são limpas, abundantes e não contribuem significativamente para o aquecimento global.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            A transição para energias sustentáveis é essencial para combater as mudanças climáticas, reduzir a 
            poluição atmosférica e garantir segurança energética para as próximas gerações. Investir em fontes 
            renováveis também gera empregos verdes e promove o desenvolvimento econômico sustentável.
          </p>
        </div>

        {/* Energy Sources */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8 text-center px-4">
          Principais Fontes de Energia Renovável
        </h2>
        <div className="space-y-6 sm:space-y-8 mb-8 sm:mb-12">
          {energySources.map((source, index) => {
            const Icon = source.icon;
            return (
              <motion.div
                key={source.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.2 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="grid md:grid-cols-2 gap-0 h-full">
                  <div className={`${index % 2 === 0 ? 'md:order-1' : 'md:order-2'} order-1`}>
                    <img
                      src={source.image}
                      alt={source.title}
                      className="w-full h-48 sm:h-56 md:h-full object-cover"
                    />
                  </div>
                  <div className={`p-6 sm:p-8 flex flex-col justify-center ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'} order-2`}>
                    <div className={`w-16 h-16 ${source.color} rounded-full flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">{source.title}</h3>
                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">{source.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Benefits */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-8 sm:mb-12 text-white">
          <div className="flex items-center gap-3 mb-8">
            <Battery className="w-10 h-10" />
            <h2 className="text-2xl sm:text-3xl font-bold">Vantagens das Energias Renováveis</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-amber-100">Benefícios Ambientais</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Redução drástica das emissões de CO₂</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Diminuição da poluição do ar e água</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Preservação de recursos naturais finitos</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Proteção de ecossistemas e biodiversidade</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-amber-100">Benefícios Socioeconômicos</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Criação de milhões de empregos verdes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Redução de custos de energia a longo prazo</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Independência energética dos países</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-200 text-xl">→</span>
                  <span>Inovação tecnológica e desenvolvimento</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">Faça Parte da Mudança</h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6 max-w-3xl mx-auto">
            Cada ação individual contribui para a transição energética. Economize energia em casa, 
            apoie políticas de energia limpa, considere instalar painéis solares e conscientize outras 
            pessoas sobre a importância das energias renováveis.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <div className="bg-emerald-100 rounded-lg px-4 sm:px-6 py-3">
              <p className="text-emerald-800 font-bold">77%</p>
              <p className="text-emerald-600 text-sm">Potencial renovável do Brasil</p>
            </div>
            <div className="bg-blue-100 rounded-lg px-4 sm:px-6 py-3">
              <p className="text-blue-800 font-bold">32M</p>
              <p className="text-blue-600 text-sm">Empregos em renováveis no mundo</p>
            </div>
            <div className="bg-amber-100 rounded-lg px-4 sm:px-6 py-3">
              <p className="text-amber-800 font-bold">-70%</p>
              <p className="text-amber-600 text-sm">Redução de custos solares em 10 anos</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default EnergiaSustentavel;
