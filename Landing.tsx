import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Zap, Target, Award, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const [, navigate] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animation-delay-2000 animate-blob"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animation-delay-4000 animate-blob"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="pt-6 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">KPSS GPT</h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">Akıllı Sınav Hazırlığı</p>
              </div>
            </div>
            <Button onClick={() => navigate("/")} size="sm" variant="outline" className="rounded-xl">
              Başla
            </Button>
          </div>
        </motion.header>

        {/* Main Content */}
        <motion.main variants={containerVariants} initial="hidden" animate="show" className="max-w-7xl mx-auto px-4 py-16 md:py-32">
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">KPSS Sınavında</span>
              <br />
              Başarıya Ulaşın
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10">
              Binlerce test sorusu, akıllı öğrenme sistemi ve kişiselleştirilmiş plan ile hedefine ulaş. Her gün daha güçlüyü keşfet.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/")}
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-10 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Hemen Başla
              <ArrowRight className="w-5 h-5 inline ml-2" />
            </motion.button>
          </motion.div>

          {/* Features Grid */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <FeatureCard
              icon={<Target className="w-6 h-6" />}
              title="Hedefli Çalışma"
              description="Kişiselleştirilmiş plan ile zayıf yönlerinize odaklanın"
              gradient="from-blue-500 to-blue-600"
            />
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Hızlı Öğrenme"
              description="Anlaşılır açıklamalar ve ipuçları ile hızlı ilerleme"
              gradient="from-indigo-500 to-indigo-600"
            />
            <FeatureCard
              icon={<Award className="w-6 h-6" />}
              title="Başarı Takibi"
              description="Detaylı istatistikler ve ilerleme grafiğinizi izleyin"
              gradient="from-purple-500 to-purple-600"
            />
            <FeatureCard
              icon={<BookOpen className="w-6 h-6" />}
              title="Kapsamlı Kütüphane"
              description="Tüm KPSS konuları için hazırlanmış sorular"
              gradient="from-pink-500 to-pink-600"
            />
          </motion.div>

          {/* Stats Section */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-8 mb-16">
            <StatsCard number="5000+" label="Soru Bankası" />
            <StatsCard number="10+" label="Konusu Kapsamlı" />
            <StatsCard number="24/7" label="Ulaşılabilir" />
          </motion.div>

          {/* CTA Section */}
          <motion.div variants={itemVariants} className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center text-white shadow-xl">
            <h3 className="text-3xl font-bold mb-4">KPSS 2025'de Başarılı Ol</h3>
            <p className="text-lg mb-8 opacity-90">Binlerce adaydan fark yarat. Akıllı öğrenme ile sana özel bir yolculuğa başla.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/")}
              className="bg-white text-indigo-600 font-semibold py-3 px-8 rounded-xl hover:bg-slate-100 transition-all duration-300 inline-flex items-center gap-2"
            >
              Ücretsiz Başla
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </motion.main>

        {/* Footer */}
        <motion.footer initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="border-t border-slate-200 dark:border-slate-800 mt-24 py-12 px-4">
          <div className="max-w-7xl mx-auto text-center text-slate-600 dark:text-slate-400 text-sm">
            <p>© 2025 KPSS GPT. Tüm hakları saklıdır. | Güvenli ve Hızlı Öğrenme Platformu</p>
          </div>
        </motion.footer>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient }: { icon: React.ReactNode; title: string; description: string; gradient: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 hover:opacity-5 transition-opacity duration-300`}></div>
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} text-white flex items-center justify-center mb-4 shadow-md`}>{icon}</div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

function StatsCard({ number, label }: { number: string; label: string }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} className="text-center">
      <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">{number}</div>
      <p className="text-slate-600 dark:text-slate-400 font-medium">{label}</p>
    </motion.div>
  );
}
