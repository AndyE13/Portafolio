import { motion } from 'motion/react';
import { Mail, Send, User, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Construir el mailto link con los datos del formulario
    const subject = encodeURIComponent(`Mensaje de ${formData.name} desde el portafolio`);
    const body = encodeURIComponent(
      `Nombre: ${formData.name}\nEmail: ${formData.email}\n\nMensaje:\n${formData.message}`
    );
    
    // Tu correo aquí - CÁMBIALO POR TU CORREO REAL
    const mailtoLink = `mailto:andrea.elizabeth.meneses.g@gmail.com?subject=${subject}&body=${body}`;
    
    // Abrir el cliente de correo del usuario
    window.location.href = mailtoLink;
    
    // Simular un pequeño delay y mostrar mensaje de éxito
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      // Limpiar el formulario después de 2 segundos
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setSubmitStatus('idle');
      }, 2000);
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#a855f7] opacity-10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-[#ffd700] opacity-10 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4">
            <span className="text-[#a855f7]">{'// '}</span>
            <span className="text-white">Contacto</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            ¿Tienes un proyecto en mente? ¡Hablemos!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="p-8 md:p-12 bg-[#1a1a24] border border-[#a855f7]/20 rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nombre */}
              <div>
                <label htmlFor="name" className="flex items-center gap-2 text-gray-300 mb-2">
                  <User size={18} className="text-[#a855f7]" />
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#a855f7]/20 rounded-lg text-white placeholder-gray-500 focus:border-[#a855f7] focus:outline-none focus:ring-2 focus:ring-[#a855f7]/20 transition-all duration-300"
                  placeholder="Tu nombre completo"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="flex items-center gap-2 text-gray-300 mb-2">
                  <Mail size={18} className="text-[#a855f7]" />
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#a855f7]/20 rounded-lg text-white placeholder-gray-500 focus:border-[#a855f7] focus:outline-none focus:ring-2 focus:ring-[#a855f7]/20 transition-all duration-300"
                  placeholder="tu@email.com"
                />
              </div>

              {/* Mensaje */}
              <div>
                <label htmlFor="message" className="flex items-center gap-2 text-gray-300 mb-2">
                  <MessageSquare size={18} className="text-[#a855f7]" />
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#a855f7]/20 rounded-lg text-white placeholder-gray-500 focus:border-[#a855f7] focus:outline-none focus:ring-2 focus:ring-[#a855f7]/20 transition-all duration-300 resize-none"
                  placeholder="Cuéntame sobre tu proyecto..."
                />
              </div>

              {/* Submit Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#a855f7] hover:bg-[#a855f7]/90 text-black font-semibold py-6 px-8 text-lg rounded-lg neon-glow-green transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    'Abriendo correo...'
                  ) : (
                    <>
                      <Send size={20} />
                      Enviar Mensaje
                    </>
                  )}
                </button>
              </motion.div>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-center"
                >
                  ✓ Abriendo tu cliente de correo...
                </motion.div>
              )}
            </form>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">O contáctame directamente:</p>
          <a
            href="mailto:andrea.meneses@example.com"
            className="inline-flex items-center gap-2 text-[#a855f7] hover:text-[#ffd700] transition-colors duration-300"
          >
            <Mail size={20} />
            andrea.meneses@example.com
          </a>
        </motion.div>
      </div>
    </section>
  );
}
