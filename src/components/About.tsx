import { motion } from 'motion/react';
import { Code, Palette, Gamepad2, Sparkles } from 'lucide-react';
import { Card } from './ui/card';

const values = [
  {
    icon: Code,
    title: 'Código Limpio',
    description: 'Escribo código legible, mantenible y escalable que otros desarrolladores disfrutan leer.',
  },
  {
    icon: Palette,
    title: 'Diseño Inmersivo',
    description: 'Creo experiencias visuales que cautivan y mantienen la atención del usuario.',
  },
  {
    icon: Gamepad2,
    title: 'UX Interactiva',
    description: 'Incorporo principios de game design para hacer las interfaces más atractivas.',
  },
  {
    icon: Sparkles,
    title: 'Innovación',
    description: 'Siempre explorando nuevas tecnologías y técnicas para mejorar la experiencia web.',
  },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#a855f7] opacity-10 blur-[80px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#ffd700] opacity-10 blur-[80px] rounded-full" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4">
            <span className="text-[#a855f7]">{'// '}</span>
            <span className="text-white">Sobre Mí</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Desarrolladora apasionada por crear mundos digitales interactivos
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#a855f7]/20">
              <img
                src="/images/And.jpeg"
                alt="Andrea Meneses"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-60" />
            </div>
            
            {/* Floating decoration */}
            <motion.div
              className="absolute -top-4 -right-4 w-32 h-32 bg-[#a855f7]/20 rounded-full blur-2xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#ffd700]/20 rounded-full blur-2xl"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <p className="text-gray-300 leading-relaxed">
                Hola, soy <span className="text-[#a855f7]">Andrea Elizabeth Meneses García</span>, 
                una desarrolladora frontend apasionada por crear experiencias web que van más allá 
                de lo ordinario.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Mi viaje en el desarrollo web comenzó con la curiosidad de entender cómo funcionan 
                las interfaces que uso diariamente. Esa curiosidad se transformó en una pasión por 
                construir experiencias digitales que no solo funcionan bien, sino que también 
                cuentan historias y crean conexiones emocionales.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Inspirada por el mundo de los <span className="text-[#ffd700]">videojuegos indie</span>, 
                busco incorporar elementos de game design en mis proyectos web: narrativa, feedback 
                inmediato, progresión y, sobre todo, la sensación de descubrimiento que hace que 
                una experiencia sea memorable.
              </p>
            </div>

            <div className="pt-4">
              <h3 className="text-xl text-white mb-4">
                <span className="text-[#a855f7]">{'> '}</span>
                Intereses
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Videojuegos Indie', 'Diseño Interactivo', 'Animaciones Web', 'UI/UX', 'Three.js', 'Arte Digital'].map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 bg-[#1a1a24] border border-[#a855f7]/20 rounded-lg text-sm text-gray-300 hover:border-[#a855f7] hover:text-[#a855f7] transition-all duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-[#1a1a24] border-[#a855f7]/10 hover:border-[#a855f7]/50 transition-all duration-300 h-full group">
                <div className="mb-4 w-12 h-12 bg-[#a855f7]/10 rounded-lg flex items-center justify-center group-hover:bg-[#a855f7]/20 transition-all duration-300">
                  <value.icon className="text-[#a855f7]" size={24} />
                </div>
                <h3 className="text-lg text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}