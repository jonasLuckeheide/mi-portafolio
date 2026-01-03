'use server'; // <--- ESTA LÍNEA ES MÁGICA. Le dice a Next: "Esto nunca sale al cliente".

export async function sendContactForm(formData: FormData) {
  // 1. Extraer datos
  const nombre = formData.get('nombre');
  const email = formData.get('email');
  const mensaje = formData.get('mensaje');

  // 2. Validación básica (Server Side)
  if (!nombre || !email || !mensaje) {
    return { success: false, message: 'Todos los campos son obligatorios.' };
  }

  // 3. Simulación de envío de email (Aquí conectarías Resend, SendGrid, etc.)
  console.log('--- NUEVO MENSAJE RECIBIDO ---');
  console.log(`De: ${nombre} (${email})`);
  console.log(`Mensaje: ${mensaje}`);
  
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true, message: '¡Mensaje enviado correctamente!' };
}