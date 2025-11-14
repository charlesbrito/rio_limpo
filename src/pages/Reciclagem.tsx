import { motion } from "framer-motion";
import { Recycle, Trash2, RefreshCw, TrendingUp } from 'lucide-react';

const Reciclagem = () => {
  const recycleTypes = [
  {
    color: "bg-blue-500",
    title: "Papel",
    items: "Jornais, revistas, caixas de papelão, cadernos"
  },
  {
    color: "bg-red-500",
    title: "Plástico",
    items: "Garrafas PET, embalagens, sacolas plásticas"
  },
  {
    color: "bg-green-500",
    title: "Vidro",
    items: "Garrafas, potes, frascos de vidro"
  },
  {
    color: "bg-yellow-500",
    title: "Metal",
    items: "Latas de alumínio, tampas metálicas, fios"
  }];


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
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
            className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-emerald-600 rounded-full mb-4 sm:mb-6">

            <Recycle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-3 sm:mb-4 px-4">Reciclagem</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            A reciclagem é fundamental para reduzir o impacto ambiental e preservar os recursos naturais do planeta
          </p>
        </div>

        {/* Main Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8 sm:mb-12 rounded-2xl overflow-hidden shadow-2xl">

          <img
            src="https://cdn-static-lumi.artvibe.ai/23/233b69cd46f8e6f40892648d7d3aacdd.jpeg"
            alt="Reciclagem de materiais"
            className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"></img>

        </motion.div>

        {/* Info Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">O Que é Reciclagem?</h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
            Reciclagem é o processo de transformação de materiais usados em novos produtos, reduzindo o consumo 
            de matérias-primas, o uso de energia e a poluição do ar e da água. É uma das principais formas de 
            contribuir para a preservação do meio ambiente e para o desenvolvimento sustentável.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            Ao reciclar, economizamos recursos naturais, reduzimos a quantidade de resíduos nos aterros sanitários 
            e diminuímos a emissão de gases poluentes. Cada pessoa pode fazer a diferença separando corretamente 
            os materiais recicláveis em casa, no trabalho e na escola.
          </p>
        </div>

        {/* Recycle Types */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8 text-center px-4">
          Tipos de Materiais Recicláveis
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {recycleTypes.map((type, index) =>
          <motion.div
            key={type.title}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            className="bg-white rounded-xl shadow-lg p-5 sm:p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

              <div className={`w-14 h-14 sm:w-16 sm:h-16 ${type.color} rounded-full flex items-center justify-center mb-4`}>
                <Trash2 className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">{type.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base">{type.items}</p>
            </motion.div>
          )}
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="bg-emerald-600 rounded-xl shadow-xl p-6 sm:p-8 text-white">

            <RefreshCw className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Benefícios Ambientais</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-emerald-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Redução da poluição do solo, água e ar</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Economia de recursos naturais não renováveis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Diminuição do desmatamento</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Menor emissão de gases de efeito estufa</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-blue-600 rounded-xl shadow-xl p-6 sm:p-8 text-white">

            <TrendingUp className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Benefícios Econômicos</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-blue-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Geração de empregos na indústria da reciclagem</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Redução de custos com matéria-prima</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Economia de energia na produção</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-200 text-lg">•</span>
                <span className="text-sm sm:text-base">Desenvolvimento de tecnologias sustentáveis</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Additional Images */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="rounded-xl overflow-hidden shadow-lg">

            <img
              src="https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Separação de materiais recicláveis"
              className="w-full h-48 sm:h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-300" />

          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="rounded-xl overflow-hidden shadow-lg">

            <img
              src="https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Coleta seletiva"
              className="w-full h-48 sm:h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-300" />

          </motion.div>
        </div>
      </motion.div>
    </div>);

};

export default Reciclagem;