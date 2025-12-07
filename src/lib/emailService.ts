import { Resend } from 'resend';
import { Event, Pet } from '@/types/index';

const getResend = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured. Please set the environment variable.');
  }
  return new Resend(apiKey);
};

export interface EmailNotificationPayload {
  toEmail: string;
  event: Event;
  pet: Pet;
  userName?: string;
}

const getImportanceLabel = (importance: string): string => {
  const labels: Record<string, string> = {
    critical: '🔴 CRÍTICO',
    high: '🟠 ALTO',
    medium: '🟡 MEDIO',
    low: '🟢 BAJO',
  };
  return labels[importance] || importance;
};

const getEventTypeLabel = (eventType: string): string => {
  const labels: Record<string, string> = {
    vaccination: 'Vacunación',
    checkup: 'Revisión Veterinaria',
    grooming: 'Aseo',
    feeding: 'Alimentación',
    training: 'Entrenamiento',
    play: 'Juego',
    medication: 'Medicamento',
    other: 'Otro',
  };
  return labels[eventType] || eventType;
};

const generateEventEmailHTML = (
  userName: string,
  event: Event,
  pet: Pet
): string => {
  const eventDate = new Date(event.start_date).toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const eventTime = event.time || 'Sin hora especificada';

  return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Evento Importante - Pet Calendar</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f5f5f5;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 3px solid #3b82f6;
          padding-bottom: 20px;
        }
        .header h1 {
          margin: 0;
          color: #1f2937;
          font-size: 24px;
        }
        .emoji {
          font-size: 32px;
          margin-right: 10px;
        }
        .greeting {
          color: #6b7280;
          margin-top: 10px;
          font-size: 16px;
        }
        .event-card {
          background-color: #f9fafb;
          border-left: 4px solid #3b82f6;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 4px;
        }
        .event-title {
          font-size: 20px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 10px;
        }
        .importance-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 16px;
          font-weight: 600;
          margin-bottom: 15px;
          font-size: 14px;
        }
        .importance-critical {
          background-color: #fee2e2;
          color: #991b1b;
        }
        .importance-high {
          background-color: #fed7aa;
          color: #92400e;
        }
        .importance-medium {
          background-color: #fef3c7;
          color: #92400e;
        }
        .importance-low {
          background-color: #dcfce7;
          color: #166534;
        }
        .event-details {
          margin-top: 15px;
        }
        .detail-row {
          margin-bottom: 12px;
          display: flex;
          align-items: flex-start;
        }
        .detail-label {
          font-weight: 600;
          color: #4b5563;
          min-width: 120px;
          margin-right: 10px;
        }
        .detail-value {
          color: #1f2937;
        }
        .description {
          background-color: #f0f9ff;
          padding: 15px;
          border-radius: 4px;
          margin-top: 15px;
          border-left: 3px solid #0ea5e9;
        }
        .description-title {
          font-weight: 600;
          color: #0369a1;
          margin-bottom: 5px;
        }
        .footer {
          background-color: #f3f4f6;
          padding: 20px;
          border-radius: 4px;
          text-align: center;
          color: #6b7280;
          font-size: 14px;
          margin-top: 30px;
        }
        .footer-link {
          color: #3b82f6;
          text-decoration: none;
        }
        .footer-link:hover {
          text-decoration: underline;
        }
        .button {
          display: inline-block;
          background-color: #3b82f6;
          color: white;
          padding: 12px 24px;
          border-radius: 6px;
          text-decoration: none;
          font-weight: 600;
          margin-top: 20px;
        }
        .button:hover {
          background-color: #2563eb;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1><span class="emoji">🐾</span>Pet Calendar</h1>
          <p class="greeting">¡Hola ${userName}!</p>
        </div>

        <div class="event-card">
          <div class="event-title">${event.title}</div>
          
          <div class="importance-badge importance-${event.importance}">
            ${getImportanceLabel(event.importance)}
          </div>

          <div class="event-details">
            <div class="detail-row">
              <span class="detail-label">🐶 Mascota:</span>
              <span class="detail-value">${pet.name}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">📋 Tipo:</span>
              <span class="detail-value">${getEventTypeLabel(event.event_type)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">📅 Fecha:</span>
              <span class="detail-value">${eventDate}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">⏰ Hora:</span>
              <span class="detail-value">${eventTime}</span>
            </div>
          </div>

          ${
            event.description
              ? `
            <div class="description">
              <div class="description-title">Notas:</div>
              <p>${event.description.replace(/\n/g, '<br>')}</p>
            </div>
          `
              : ''
          }

          <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://pet-calendar.app'}/calendar" class="button">
            Ver en Calendario
          </a>
        </div>

        <div class="footer">
          <p>Este es un recordatorio automático de Pet Calendar.</p>
          <p>Puedes desactivar las notificaciones en la configuración de eventos.</p>
          <p><a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://pet-calendar.app'}/settings" class="footer-link">Ir a Configuración</a></p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const sendEventEmailNotification = async (
  payload: EmailNotificationPayload
): Promise<{ success: boolean; error?: string }> => {
  try {
    const resend = getResend();

    const htmlContent = generateEventEmailHTML(
      payload.userName || 'Usuario',
      payload.event,
      payload.pet
    );

    const response = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@pet-calendar.app',
      to: payload.toEmail,
      subject: `${getImportanceLabel(payload.event.importance)} - ${payload.event.title} para ${payload.pet.name}`,
      html: htmlContent,
    });

    if (response.error) {
      console.error('Resend error:', response.error);
      return {
        success: false,
        error: response.error.message,
      };
    }

    return {
      success: true,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Email sending error:', errorMessage);
    return {
      success: false,
      error: errorMessage,
    };
  }
};

export const sendBatchEventEmails = async (
  payloads: EmailNotificationPayload[]
): Promise<{
  successful: number;
  failed: number;
  errors: string[];
}> => {
  const results = {
    successful: 0,
    failed: 0,
    errors: [] as string[],
  };

  for (const payload of payloads) {
    const result = await sendEventEmailNotification(payload);
    if (result.success) {
      results.successful++;
    } else {
      results.failed++;
      if (result.error) {
        results.errors.push(`${payload.toEmail}: ${result.error}`);
      }
    }
  }

  return results;
};
