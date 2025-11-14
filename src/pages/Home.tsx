import { motion } from "framer-motion";
import { GraduationCap, Users, Target, Heart } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 sm:mb-6 px-4">

            Projeto de Extensão Universitária
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">

            Promovendo a conscientização ambiental através da educação e ação comunitária
          </motion.p>
        </div>

        {/* Image Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-12 sm:mb-16 rounded-2xl overflow-hidden shadow-2xl">

          <img
            src="https://images.pexels.com/photos/1268076/pexels-photo-1268076.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Sustentabilidade e Meio Ambiente"
            className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover" />

        </motion.div>

        {/* About Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center gap-3 flex-wrap">
            <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-600 flex-shrink-0" />
            <span>Sobre o Projeto</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
            Este projeto de extensão universitária foi criado com o objetivo de promover a educação ambiental 
            e a sustentabilidade em nossa comunidade. Através de ações práticas e campanhas de conscientização, 
            buscamos criar um impacto positivo no meio ambiente e inspirar mudanças de comportamento.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">Nosso time é composto por  voluntários dedicados a fazer a diferença. 
            Trabalhamos em diversas frentes: reciclagem, limpeza de rios e promoção de energias renováveis, 
            sempre com foco na educação e engajamento comunitário.

          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-xl shadow-lg p-5 sm:p-6 hover:shadow-2xl transition-shadow duration-300">

            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <Target className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">Nossa Missão</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Educar e mobilizar a comunidade para práticas sustentáveis, criando um futuro mais verde e consciente.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white rounded-xl shadow-lg p-5 sm:p-6 hover:shadow-2xl transition-shadow duration-300">

            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Users className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">Comunidade</h3>
            <p className="text-sm sm:text-base text-gray-600">Contamos com voluntários ativos participando de ações e eventos ao longo do ano.

            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-white rounded-xl shadow-lg p-5 sm:p-6 hover:shadow-2xl transition-shadow duration-300 sm:col-span-2 lg:col-span-1">

            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-amber-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">Impacto</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Projetos que já beneficiaram milhares de pessoas e ajudaram a preservar o meio ambiente local.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>);

};

export default Home;