import mailConfig from '@config/mail'
import IMailTemplateProvider from '@shared/container/providers/MailTemplateProvider/models/IMailTemplateProvider'
import nodemailer, { Transporter } from 'nodemailer'
import { inject, injectable } from 'tsyringe'
import ISendMailDTO from '../dtos/ISendMailDTO'
import IMailProvider from '../models/IMailProvider'
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'

@injectable()
export default class SESMailProvider implements IMailProvider {
  private client: Transporter;

  constructor(
    @inject('MailTemplateProvider')
    private mailTemplateProvider: IMailTemplateProvider,
  ) {
    // Configura o SESClient do AWS SDK v3
    const ses = new SESClient({
      region: process.env.AWS_DEFAULT_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    // Inicializa o nodemailer com o SESClient do SDK v3
    this.client = nodemailer.createTransport({
      SES: { ses, aws: { SendEmailCommand } },
      sendingRate: 1, // max 1 mensagem/segundo
    });
  }

  public async sendMail({
    to,
    from,
    subject,
    templateData,
  }: ISendMailDTO): Promise<void> {
    const { name, email } = mailConfig.defaults.from;

    // Envio de e-mail usando template
    await this.client.sendMail({
      from: {
        name: from?.name || name,
        address: from?.email || email,
      },
      to: {
        name: to.name,
        address: to.email,
      },
      subject,
      html: await this.mailTemplateProvider.parse(templateData),
    });
  }
}
