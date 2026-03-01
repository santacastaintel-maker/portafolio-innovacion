import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, User, Mail, Send, Twitter, Github, Linkedin, CheckCircle, AlertCircle } from 'lucide-react';
import { useContactForm } from '../hooks/useContactForm';

interface ContactProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

// ─── Sub-components ────────────────────────────────────────────────────────────

interface FieldErrorProps {
  error?: string;
  id: string;
}

function FieldError({ error, id }: FieldErrorProps) {
  return (
    <AnimatePresence>
      {error && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400"
        >
          <AlertCircle size={12} aria-hidden="true" />
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Contact({ onNavigate, isDark }: ContactProps) {
  const {
    values,
    errors,
    status,
    handleChange,
    handleBlur,
    handleSubmit,
    resetStatus,
  } = useContactForm();

  const isSubmitting = status === 'submitting';
  const isSuccess = status === 'success';
  const isError = status === 'error';

  const inputBase =
    'block w-full pl-10 pr-4 py-3.5 bg-white dark:bg-slate-800 border rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all shadow-sm';

  const inputClass = (hasError: boolean) =>
    `${inputBase} ${hasError
      ? 'border-red-400 dark:border-red-500 focus:ring-red-400/50'
      : 'border-slate-200 dark:border-slate-700 focus:ring-primary/50 focus:border-primary'
    }`;

  return (
    <div className={`bg-background-light dark:bg-background-dark font-sans antialiased text-slate-900 dark:text-slate-100 min-h-screen flex flex-col ${isDark ? 'dark' : ''}`}>

      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => onNavigate('home')}
            aria-label="Volver a inicio"
            className="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-slate-100"
          >
            <ArrowLeft size={24} aria-hidden="true" />
          </button>
          <h2 className="text-lg font-bold tracking-tight">Contacto</h2>
          <div className="w-10" aria-hidden="true" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-lg mx-auto w-full px-5 pt-6 pb-12">

        {/* Hero Text */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-3 bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
            ¿Tienes un proyecto en mente? Hablemos.
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            Cuéntame sobre tu idea y cómo puedo ayudarte a hacerla realidad.
          </p>
        </motion.div>

        {/* Success State */}
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              role="alert"
              aria-live="polite"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mb-6 flex flex-col items-center gap-3 rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/30 p-6 text-center"
            >
              <CheckCircle size={40} className="text-green-500" aria-hidden="true" />
              <h3 className="text-lg font-bold text-green-800 dark:text-green-300">¡Mensaje enviado!</h3>
              <p className="text-sm text-green-700 dark:text-green-400">
                Gracias por contactarme. Te responderé a la brevedad. 🚀
              </p>
              <button
                onClick={resetStatus}
                className="mt-2 text-sm font-semibold text-green-700 dark:text-green-400 underline underline-offset-2 hover:text-green-900 dark:hover:text-green-200 transition-colors"
              >
                Enviar otro mensaje
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error State */}
        <AnimatePresence>
          {isError && (
            <motion.div
              role="alert"
              aria-live="assertive"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/30 p-4"
            >
              <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-red-700 dark:text-red-400">
                Hubo un error al enviar el mensaje. Por favor intenta de nuevo o contáctame directamente por redes sociales.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact Form */}
        {!isSuccess && (
          <form
            className="flex flex-col gap-5"
            onSubmit={handleSubmit}
            aria-label="Formulario de contacto"
            noValidate
          >
            {/* Name Field */}
            <div className="group">
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 transition-colors group-focus-within:text-primary"
              >
                Nombre <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User size={20} aria-hidden="true" />
                </div>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Tu nombre completo"
                  required
                  aria-required="true"
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  aria-invalid={!!errors.name}
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass(!!errors.name)}
                />
              </div>
              <FieldError error={errors.name} id="name-error" />
            </div>

            {/* Email Field */}
            <div className="group">
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 transition-colors group-focus-within:text-primary"
              >
                Correo electrónico <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="ejemplo@correo.com"
                  required
                  aria-required="true"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  aria-invalid={!!errors.email}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass(!!errors.email)}
                />
              </div>
              <FieldError error={errors.email} id="email-error" />
            </div>

            {/* Message Field */}
            <div className="group">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 transition-colors group-focus-within:text-primary"
              >
                Mensaje <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <div className="relative">
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Describe brevemente tu proyecto..."
                  required
                  aria-required="true"
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  aria-invalid={!!errors.message}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full p-4 bg-white dark:bg-slate-800 border rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all shadow-sm resize-none ${errors.message
                      ? 'border-red-400 dark:border-red-500 focus:ring-red-400/50'
                      : 'border-slate-200 dark:border-slate-700 focus:ring-primary/50 focus:border-primary'
                    }`}
                />
              </div>
              <FieldError error={errors.message} id="message-error" />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
              className="mt-2 w-full bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>Enviando...</span>
                </>
              ) : (
                <>
                  <span>Enviar Mensaje</span>
                  <Send size={20} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Social Links */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
            O encuéntrame en
          </h3>
          <div className="flex gap-4" role="list" aria-label="Redes sociales">
            {[
              { icon: <Twitter size={24} aria-hidden="true" />, label: 'Twitter', href: '#' },
              { icon: <Github size={24} aria-hidden="true" />, label: 'GitHub', href: '#' },
              { icon: <Linkedin size={24} aria-hidden="true" />, label: 'LinkedIn', href: '#' },
            ].map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                role="listitem"
                aria-label={`Visitar perfil de ${label}`}
                className="flex-1 flex items-center justify-center p-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
              >
                <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary dark:group-hover:text-primary transition-colors">
                  {icon}
                </span>
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
