import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Heart, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-[#a855f7]/10 bg-[#0a0a0f]">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.div
              className="text-2xl mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-[#a855f7]">{'<'}</span>
              <span className="text-white">AEM</span>
              <span className="text-[#a855f7]">{'/>'}</span>
            </motion.div>
            <p className="text-gray-400 text-sm">
              Creando experiencias web que combinan código, diseño y creatividad.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Enlaces Rápidos</h3>
            <div className="space-y-2">
              {['Inicio', 'Portafolio', 'Sobre Mí', 'CV', 'Blog'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(' ', '')}`}
                  className="block text-gray-400 hover:text-[#a855f7] transition-colors duration-300 text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">Contacto</h3>
            <div className="space-y-3">
              <a
                href="mailto:andrea.meneses@example.com"
                className="flex items-center gap-2 text-gray-400 hover:text-[#a855f7] transition-colors duration-300 text-sm"
              >
                <Mail size={16} />
                andrea.elizabeth.meneses.g@gmail.com
              </a>
              
              <div className="flex gap-4 pt-2">
                <motion.a
                  href="https://github.com/andreameneses"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#1a1a24] border border-[#a855f7]/20 rounded-lg flex items-center justify-center text-gray-400 hover:text-[#a855f7] hover:border-[#a855f7] transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -3 }}
                >
                  <Github size={20} />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/andrea-elizabeth-meneses/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#1a1a24] border border-[#a855f7]/20 rounded-lg flex items-center justify-center text-gray-400 hover:text-[#a855f7] hover:border-[#a855f7] transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -3 }}
                >
                  <Linkedin size={20} />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#a855f7]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Andrea Elizabeth Meneses García. Hecho con{' '}
            <Heart size={14} className="inline text-[#a855f7] fill-[#a855f7]" /> y mucho código.
          </p>
          
          <motion.button
            onClick={scrollToTop}
            className="w-10 h-10 bg-[#a855f7] rounded-lg flex items-center justify-center text-black hover:bg-[#a855f7]/90 transition-all duration-300 neon-glow-green"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}