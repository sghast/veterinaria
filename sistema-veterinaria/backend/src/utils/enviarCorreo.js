import transporter from "../config/email.js";

const enviarCorreo = async (destinatario, enlace) => {
  if (!process.env.EMAIL_USER?.trim() ||
      !process.env.EMAIL_APP_PASSWORD?.trim()) {
    throw new Error(
      "SMTP no configurado: revisa EMAIL_USER y EMAIL_APP_PASSWORD"
    );
  }

  try {
    await transporter.sendMail({
      from: `"SmartVET" <${process.env.EMAIL_USER.trim()}>`,
      to: destinatario,
      subject: "Confirma tu cuenta de SmartVET",
      text: `Bienvenido a SmartVET.

Para confirmar tu cuenta, abre el siguiente enlace:

${enlace}

El enlace vence en 30 minutos.

Si no solicitaste esta cuenta, ignora este mensaje.`
    });
  } catch (error) {
    if (error.code === "EAUTH") {
      throw new Error(
        "Gmail rechazó las credenciales SMTP. Genera una nueva contraseña de aplicación."
      );
    }
    throw error;
  }
};

export default enviarCorreo;