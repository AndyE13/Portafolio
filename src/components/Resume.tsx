import { motion } from 'motion/react';
import { Download, Briefcase, GraduationCap, Code2, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const experience = [
  {
    year: '2024 - Presente',
    title: 'Senior Frontend Developer',
    company: 'Digital Innovations Studio',
    description: 'Liderando el desarrollo de aplicaciones web interactivas con React, Three.js y motion. Implementación de sistemas de diseño escalables.',
  },
  {
    year: '2022 - 2024',
    title: 'Frontend Developer',
    company: 'Creative Tech Labs',
    description: 'Desarrollo de interfaces responsive y accesibles. Colaboración con diseñadores UX/UI para crear experiencias de usuario excepcionales.',
  },
  {
    year: '2020 - 2022',
    title: 'Junior Frontend Developer',
    company: 'StartUp Hub',
    description: 'Participación en proyectos de múltiples clientes utilizando tecnologías modernas de JavaScript y frameworks populares.',
  },
];

const education = [
  {
    year: '2018 - 2022',
    title: 'Ingeniería en Sistemas Computacionales',
    institution: 'Universidad Tecnológica',
    description: 'Especialización en desarrollo web y aplicaciones interactivas.',
  },
  {
    year: '2023',
    title: 'Certificación en UX/UI Design',
    institution: 'Design Institute',
    description: 'Principios de diseño centrado en el usuario y prototipado interactivo.',
  },
];

const technicalSkills = [
  { name: 'JavaScript / TypeScript', level: 95 },
  { name: 'React / Next.js', level: 90 },
  { name: 'HTML5 / CSS3', level: 95 },
  { name: 'Three.js / WebGL', level: 80 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'Git / GitHub', level: 85 },
  { name: 'Motion / GSAP', level: 85 },
  { name: 'Responsive Design', level: 95 },
];

const softSkills = [
  'Pensamiento Creativo',
  'Resolución de Problemas',
  'Trabajo en Equipo',
  'Comunicación Efectiva',
  'Gestión del Tiempo',
  'Adaptabilidad',
  'Atención al Detalle',
  'Aprendizaje Continuo',
];

export function Resume() {
  return (
    <section id="resume" className="py-24 px-6 relative overflow-hidden bg-[#0a0a0f]">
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
            <span className="text-white">Currículum</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Mi trayectoria profesional y habilidades
          </p>
          <Button 
            asChild
            className="bg-[#ffd700] hover:bg-[#ffd700]/90 text-black neon-glow-gold"
          >
            <a 
              href="/CV/Curriculum.pdf" 
              download="Curriculum-Andrea-Meneses.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={20} className="mr-2" />
              Descargar CV
            </a>
          </Button>
        </motion.div>

        {/* Experience & Education */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#a855f7]/10 rounded-lg flex items-center justify-center">
                <Briefcase className="text-[#a855f7]" size={24} />
              </div>
              <h3 className="text-2xl text-white">Experiencia</h3>
            </div>

            <div className="space-y-6">
              {experience.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-[#1a1a24] border-[#a855f7]/10 hover:border-[#a855f7]/50 transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#a855f7] transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                    
                    <div className="pl-4">
                      <span className="text-[#a855f7] text-sm">{item.year}</span>
                      <h4 className="text-lg text-white mt-1 mb-1">{item.title}</h4>
                      <p className="text-[#ffd700] text-sm mb-3">{item.company}</p>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#ffd700]/10 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-[#ffd700]" size={24} />
              </div>
              <h3 className="text-2xl text-white">Educación</h3>
            </div>

            <div className="space-y-6">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-[#1a1a24] border-[#ffd700]/10 hover:border-[#ffd700]/50 transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#ffd700] transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                    
                    <div className="pl-4">
                      <span className="text-[#ffd700] text-sm">{item.year}</span>
                      <h4 className="text-lg text-white mt-1 mb-1">{item.title}</h4>
                      <p className="text-[#a855f7] text-sm mb-3">{item.institution}</p>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#a855f7]/10 rounded-lg flex items-center justify-center">
                <Code2 className="text-[#a855f7]" size={24} />
              </div>
              <h3 className="text-2xl text-white">Habilidades Técnicas</h3>
            </div>

            <div className="space-y-4">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 text-sm">{skill.name}</span>
                    <span className="text-[#a855f7] text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-[#1a1a24] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#a855f7] to-[#ffd700]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.05 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#ffd700]/10 rounded-lg flex items-center justify-center">
                <Users className="text-[#ffd700]" size={24} />
              </div>
              <h3 className="text-2xl text-white">Habilidades Blandas</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="p-4 bg-[#1a1a24] border-[#a855f7]/10 hover:border-[#a855f7]/50 transition-all duration-300 text-center group cursor-pointer">
                    <p className="text-gray-300 text-sm group-hover:text-[#a855f7] transition-colors duration-300">
                      {skill}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}