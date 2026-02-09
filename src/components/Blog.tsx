import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, Gamepad2 } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

const blogPosts = [
  {
    id: 1,
    title: 'Programar es como subir de nivel',
    excerpt: 'Descubre cómo los principios de game design pueden transformar tu enfoque al aprendizaje de programación y convertir cada bug en un desafío emocionante.',
    date: '2026-02-05',
    readTime: '8 min',
    category: 'Reflexión',
    featured: true,
    image: 'https://images.unsplash.com/photo-1760604359281-b738de589439?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MDYxMjM4OXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    title: 'Creando animaciones inmersivas con Motion',
    excerpt: 'Guía práctica para implementar animaciones fluidas y performantes en React usando Motion (Framer Motion).',
    date: '2026-01-28',
    readTime: '12 min',
    category: 'Tutorial',
    featured: false,
    image: 'https://images.unsplash.com/photo-1630522790858-50b4ef44944b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzcwNTgzODM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    title: 'Three.js para desarrolladores frontend',
    excerpt: 'Introducción al mundo 3D en la web: cómo empezar con Three.js sin experiencia previa en gráficos 3D.',
    date: '2026-01-20',
    readTime: '15 min',
    category: 'Tutorial',
    featured: false,
    image: 'https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhcmslMjB0ZWNobm9sb2d5JTIwM2QlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MDYxMjM4OHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    title: 'El arte de las microinteracciones',
    excerpt: 'Por qué los pequeños detalles marcan la diferencia en la experiencia del usuario y cómo implementarlos efectivamente.',
    date: '2026-01-15',
    readTime: '6 min',
    category: 'UX/UI',
    featured: false,
    image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcwNTk1NzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    title: 'Optimización de performance en React',
    excerpt: 'Técnicas avanzadas para mejorar el rendimiento de tus aplicaciones React sin sacrificar la experiencia del usuario.',
    date: '2026-01-08',
    readTime: '10 min',
    category: 'Performance',
    featured: false,
    image: 'https://images.unsplash.com/photo-1630522790858-50b4ef44944b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzcwNTgzODM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    title: 'Mi viaje en el desarrollo frontend',
    excerpt: 'Lecciones aprendidas, retos superados y consejos para quienes están comenzando en el mundo del desarrollo web.',
    date: '2026-01-01',
    readTime: '7 min',
    category: 'Reflexión',
    featured: false,
    image: 'https://images.unsplash.com/photo-1741466071728-cc5691bfb535?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMHNldHVwfGVufDF8fHx8MTc3MDU0OTE0OHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const featuredPost = blogPosts.find((post) => post.featured);
const regularPosts = blogPosts.filter((post) => !post.featured);

export function Blog() {
  return (
    <section id="blog" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#a855f7] opacity-5 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#ffd700] opacity-5 blur-[100px] rounded-full" />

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
            <span className="text-white">Blog</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Pensamientos, tutoriales y reflexiones sobre desarrollo web
          </p>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <Card className="bg-[#1a1a24] border-[#a855f7]/20 overflow-hidden group hover:border-[#a855f7]/50 transition-all duration-300">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden h-64 lg:h-auto">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a24] via-transparent to-transparent opacity-60" />
                  
                  {/* Featured badge */}
                  <div className="absolute top-6 left-6">
                    <div className="flex items-center gap-2 bg-[#a855f7] text-black px-4 py-2 rounded-full">
                      <Gamepad2 size={16} />
                      <span className="text-sm">Destacado</span>
                    </div>
                  </div>
                </div>

                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-[#a855f7]/10 border border-[#a855f7]/20 rounded-full text-xs text-[#a855f7]">
                      {featuredPost.category}
                    </span>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(featuredPost.date).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {featuredPost.readTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-3xl lg:text-4xl text-white mb-4 group-hover:text-[#a855f7] transition-colors duration-300">
                    {featuredPost.title}
                  </h3>

                  <p className="text-gray-400 mb-6 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>

                  <Button className="bg-[#a855f7] hover:bg-[#a855f7]/90 text-black w-fit group/btn">
                    Leer más
                    <ArrowRight
                      size={16}
                      className="ml-2 transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-[#1a1a24] border-[#a855f7]/10 overflow-hidden group hover:border-[#a855f7]/50 transition-all duration-300 h-full flex flex-col">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24] via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="px-3 py-1 bg-[#a855f7]/10 border border-[#a855f7]/20 rounded-full text-xs text-[#a855f7]">
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-xl text-white mb-2 group-hover:text-[#a855f7] transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-[#a855f7]/10">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(post.date).toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}