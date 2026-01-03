'use client'; // Necesario para interactividad

import { sendContactForm } from "@/actions/contact"; // Importamos la función del servidor
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  // Manejador del submit
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(event.currentTarget);
    
    // Llamada directa a la función del servidor
    const response = await sendContactForm(formData);

    if (response.success) {
      setStatus('success');
      setFeedback(response.message);
      (event.target as HTMLFormElement).reset(); // Limpiar form
    } else {
      setStatus('error');
      setFeedback(response.message);
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-slate-900 mb-6 text-center">Contáctame</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-md border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Nombre */}
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 mb-1">Nombre</label>
            <input 
              type="text" 
              name="nombre" 
              id="nombre"
              required 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input 
              type="email" 
              name="email" 
              id="email"
              required 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Mensaje */}
          <div>
            <label htmlFor="mensaje" className="block text-sm font-medium text-slate-700 mb-1">Mensaje</label>
            <textarea 
              name="mensaje" 
              id="mensaje"
              rows={4} 
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            ></textarea>
          </div>

          {/* Botón Submit */}
          <button 
            type="submit" 
            disabled={status === 'loading'}
            className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-blue-600 disabled:bg-slate-400 transition-colors"
          >
            {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
          </button>

          {/* Feedback */}
          {feedback && (
            <div className={`p-4 rounded-lg text-center ${status === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {feedback}
            </div>
          )}

        </form>
      </div>
    </div>
  );
}