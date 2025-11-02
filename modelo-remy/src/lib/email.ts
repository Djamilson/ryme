import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail({ to, subject, html, text }: EmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || 'ReMy <noreply@remy.com>',
      to,
      subject,
      html,
      text,
    })
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Error sending email:', error)
    return { success: false, error }
  }
}

export const emailTemplates = {
  welcome: (name: string) => ({
    subject: 'Bem-vindo ao ReMy! 🌱',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #171717; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #ed1d24, #dd242a); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px; border: 1px solid #e5e5e5; border-top: none; }
            .button { display: inline-block; padding: 12px 24px; background: #ed1d24; color: white; text-decoration: none; border-radius: 6px; margin-top: 20px; }
            .footer { text-align: center; padding: 20px; color: #666666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Bem-vindo ao ReMy!</h1>
            </div>
            <div class="content">
              <p>Olá ${name},</p>
              <p>Estamos muito felizes em ter você na nossa comunidade sustentável!</p>
              <p>Comece a explorar produtos incríveis, vender seus itens usados ou trocar diretamente com outros membros.</p>
              <a href="${process.env.NEXTAUTH_URL}" class="button">Explorar ReMy</a>
              <p>Juntos, estamos construindo um futuro mais sustentável! 🌍</p>
            </div>
            <div class="footer">
              <p>© 2025 ReMy. Construindo um futuro mais sustentável juntos.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }),

  tradeProposed: (initiatorName: string, itemTitle: string) => ({
    subject: `Nova proposta de troca: ${itemTitle}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #171717; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #e9a42e, #ed1d24); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px; border: 1px solid #e5e5e5; border-top: none; }
            .button { display: inline-block; padding: 12px 24px; background: #ed1d24; color: white; text-decoration: none; border-radius: 6px; margin-top: 20px; }
            .footer { text-align: center; padding: 20px; color: #666666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Nova Proposta de Troca! 🔄</h1>
            </div>
            <div class="content">
              <p>Olá,</p>
              <p><strong>${initiatorName}</strong> propôs uma troca para o item <strong>"${itemTitle}"</strong>.</p>
              <p>Acesse sua conta para ver os detalhes da proposta e responder.</p>
              <a href="${process.env.NEXTAUTH_URL}/minhas-trocas" class="button">Ver Proposta</a>
            </div>
            <div class="footer">
              <p>© 2025 ReMy. Construindo um futuro mais sustentável juntos.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }),

  purchaseCompleted: (buyerName: string, itemTitle: string, sellerName: string) => ({
    subject: `Compra realizada: ${itemTitle}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #171717; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1a7f64, #2abf8e); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px; border: 1px solid #e5e5e5; border-top: none; }
            .button { display: inline-block; padding: 12px 24px; background: #1a7f64; color: white; text-decoration: none; border-radius: 6px; margin-top: 20px; }
            .footer { text-align: center; padding: 20px; color: #666666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Compra Realizada! ✅</h1>
            </div>
            <div class="content">
              <p>Olá ${buyerName},</p>
              <p>Sua compra do item <strong>"${itemTitle}"</strong> foi confirmada!</p>
              <p>Entre em contato com o vendedor <strong>${sellerName}</strong> para combinar a entrega.</p>
              <a href="${process.env.NEXTAUTH_URL}/minhas-compras" class="button">Ver Detalhes</a>
              <p>Não esqueça de deixar uma avaliação após receber o produto! ⭐</p>
            </div>
            <div class="footer">
              <p>© 2025 ReMy. Construindo um futuro mais sustentável juntos.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }),
}


