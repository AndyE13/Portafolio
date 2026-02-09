import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { ThreeBackground } from './ThreeBackground';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Animated Background */}
      <ThreeBackground />
      
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24]/80 to-[#0a0a0f]" />
        
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `linear-gradient(#a855f7 1px, transparent 1px), linear-gradient(90deg, #a855f7 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#a855f7] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-4 px-4 py-2 bg-[#a855f7]/10 border border-[#a855f7]/30 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-[#a855f7] text-sm tracking-wider">FRONTEND DEVELOPER</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight">
              <motion.span
                className="block text-white"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Andrea Elizabeth
              </motion.span>
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#ffd700] text-neon-glow"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                Meneses García
              </motion.span>
            </h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-400 mb-4 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Frontend Developer | Interactive Web Experiences
            </motion.p>

            <motion.p
              className="text-base md:text-lg text-gray-500 mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Creando experiencias web inmersivas que combinan código elegante, 
              diseño minimalista y la magia de las interfaces interactivas.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <Button
                asChild
                className="bg-[#a855f7] hover:bg-[#a855f7]/90 text-black px-8 py-6 text-lg neon-glow-green transition-all duration-300"
              >
                <a href="#portfolio">Ver Portafolio</a>
              </Button>
              <Button
                variant="outline"
                className="border-[#a855f7] text-[#a855f7] hover:bg-[#a855f7] hover:text-black px-8 py-6 text-lg transition-all duration-300"
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Contactar
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-6 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <motion.a
                href="mailto:andrea.elizabeth.meneses.g@gmail.com"
                className="p-3 bg-[#1a1a24] border border-[#a855f7]/20 rounded-lg text-gray-400 hover:text-[#a855f7] hover:border-[#a855f7] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={24} />
              </motion.a>
              <motion.a
                href="https://github.com/AndyE13"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#1a1a24] border border-[#a855f7]/20 rounded-lg text-gray-400 hover:text-[#a855f7] hover:border-[#a855f7] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/andrea-elizabeth-meneses/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#1a1a24] border border-[#a855f7]/20 rounded-lg text-gray-400 hover:text-[#a855f7] hover:border-[#a855f7] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={24} />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#portfolio"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#a855f7]"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  );
}