import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ThreeBackgroundPortfolio } from './ThreeBackgroundPortfolio';

const projects = [
  {
    id: 1,
    title: 'Nebula Dashboard',
    description: 'Dashboard interactivo con visualizaciones de datos en tiempo real y animaciones 3D.',
    image: 'https://images.unsplash.com/photo-1630522790858-50b4ef44944b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzcwNTgzODM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['React', 'Three.js', 'TypeScript', 'Tailwind CSS'],
    demoUrl: '#',
    repoUrl: '#',
  },
 /* {
    id: 2,
    title: 'Pixel Quest',
    description: 'Plataforma de gamificación para aprendizaje de programación con niveles interactivos.',
    image: 'https://images.unsplash.com/photo-1760604359281-b738de589439?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MDYxMjM4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['Next.js', 'Motion', 'WebGL', 'Node.js'],
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 3,
    title: 'Aurora Design System',
    description: 'Sistema de diseño modular y escalable con componentes reutilizables y documentación completa.',
    image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcwNTk1NzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['React', 'Storybook', 'CSS Modules', 'Figma'],
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 4,
    title: 'Synthwave Portfolio',
    description: 'Portafolio creativo con estética retro-futurista y animaciones inmersivas.',
    image: 'https://images.unsplash.com/photo-1741466071728-cc5691bfb535?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMHNldHVwfGVufDF8fHx8MTc3MDU0OTE0OHww&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['React', 'GSAP', 'Canvas API', 'Sass'],
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 5,
    title: 'Code Chronicle',
    description: 'Blog técnico con editor Markdown en vivo y sistema de comentarios interactivo.',
    image: 'https://images.unsplash.com/photo-1630522790858-50b4ef44944b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzcwNTgzODM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['Next.js', 'MDX', 'PostgreSQL', 'Auth0'],
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 6,
    title: 'Stellar Chat',
    description: 'Aplicación de mensajería en tiempo real con cifrado end-to-end.',
    image: 'https://images.unsplash.com/photo-1760604359281-b738de589439?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MDYxMjM4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    technologies: ['React', 'WebSocket', 'Redux', 'Express'],
    demoUrl: '#',
    repoUrl: '#',
  },*/
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 relative overflow-hidden">
      {/* 3D Background - Temporalmente desactivado para debugging */}
      {/* <ThreeBackgroundPortfolio /> */}
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#a855f7] opacity-5 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ffd700] opacity-5 blur-[100px] rounded-full" />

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
            <span className="text-white">Portafolio</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Proyectos que fusionan creatividad, tecnología y experiencias interactivas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group bg-[#1a1a24] border-[#a855f7]/10 overflow-hidden hover:border-[#a855f7]/50 transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24] via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl mb-2 text-white">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#a855f7]/10 border border-[#a855f7]/20 rounded-full text-xs text-[#a855f7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 bg-[#a855f7] hover:bg-[#a855f7]/90 text-black"
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} className="mr-2" />
                        Demo
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="flex-1 border-[#a855f7]/30 text-[#a855f7] hover:bg-[#a855f7] hover:text-black"
                    >
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        Código
                      </a>
                    </Button>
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