import { motion } from "framer-motion";
import { Droplets, Fish, AlertTriangle, Heart } from 'lucide-react';

const LimpezaRios = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-blue-600 rounded-full mb-4 sm:mb-6">

            <Droplets className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-3 sm:mb-4 px-4">Limpeza de Rios</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Preservar nossos rios é garantir água limpa e vida saudável para as futuras gerações
          </p>
        </div>

        {/* Main Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8 sm:mb-12 rounded-2xl overflow-hidden shadow-2xl">

          <img
            src="https://cdn-static-lumi.artvibe.ai/4f/4ffa2a2f60b191d5fa6b42b0ea87078b.jpeg"
            alt="Rio limpo e preservado"
            className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"></img>

        </motion.div>

        {/* Problem Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-8 sm:mb-12">
          <div className="flex items-center gap-3 mb-4 sm:mb-6 flex-wrap">
            <AlertTriangle className="w-7 h-7 sm:w-8 sm:h-8 text-red-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">O Problema da Poluição</h2>
          </div>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
            A poluição dos rios é um dos maiores problemas ambientais da atualidade. Resíduos sólidos, esgoto 
            doméstico não tratado, agrotóxicos e produtos químicos industriais são despejados diariamente em 
            nossos cursos d'água, causando danos irreparáveis ao ecossistema aquático.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            Rios poluídos afetam não apenas a vida aquática, mas também a saúde humana, a agricultura e o 
            abastecimento de água potável. É fundamental que tomemos medidas urgentes para reverter essa situação 
            e proteger nossos recursos hídricos.
          </p>
        </div>

        {/* Impact Cards */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8 text-center px-4">
          Impactos da Poluição dos Rios
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-red-500 rounded-xl shadow-lg p-6 sm:p-8 text-white hover:shadow-2xl transition-all duration-300">

            <Fish className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Vida Aquática</h3>
            <p className="leading-relaxed text-sm sm:text-base">
              Morte de peixes e outros animais aquáticos devido à falta de oxigênio e contaminação por substâncias tóxicas
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-orange-500 rounded-xl shadow-lg p-6 sm:p-8 text-white hover:shadow-2xl transition-all duration-300">

            <Heart className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Saúde Humana</h3>
            <p className="leading-relaxed text-sm sm:text-base">
              Doenças transmitidas pela água contaminada como hepatite, cólera, diarreia e infecções parasitárias
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-purple-500 rounded-xl shadow-lg p-6 sm:p-8 text-white hover:shadow-2xl transition-all duration-300 sm:col-span-2 lg:col-span-1">

            <Droplets className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Recursos Hídricos</h3>
            <p className="leading-relaxed text-sm sm:text-base">
              Redução da disponibilidade de água potável e aumento dos custos de tratamento para consumo humano
            </p>
          </motion.div>
        </div>

        {/* Solutions */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-8 sm:mb-12 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">Como Podemos Ajudar?</h2>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-4 text-cyan-100">Ações Individuais</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Não jogue lixo em rios, lagos e praias</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Descarte corretamente óleo de cozinha usado</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Reduza o uso de produtos químicos domésticos</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Participe de mutirões de limpeza</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-4 text-cyan-100">Ações Coletivas</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Cobrar tratamento de esgoto das autoridades</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Apoiar projetos de recuperação de rios</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Educar a comunidade sobre preservação</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-200 text-lg sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-sm sm:text-base">Denunciar crimes ambientais</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Additional Images */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="rounded-xl overflow-hidden shadow-lg">

            <img
              src="https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Voluntários limpando rio"
              className="w-full h-48 sm:h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-300" />

            <div className="bg-white p-4">
              <p className="text-gray-700 font-medium text-sm sm:text-base">Mutirão de limpeza voluntária</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="rounded-xl overflow-hidden shadow-lg">

            <img
              src="https://images.pexels.com/photos/2404370/pexels-photo-2404370.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Água limpa"
              className="w-full h-48 sm:h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-300" />

            <div className="bg-white p-4">
              <p className="text-gray-700 font-medium text-sm sm:text-base">Água limpa para as futuras gerações</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>);

};

export default LimpezaRios;