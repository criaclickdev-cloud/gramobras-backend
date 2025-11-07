import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, project, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Nome, e-mail e mensagem são obrigatórios' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const html = `
      <h1>Nova Solicitação de Orçamento</h1>
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>E-mail:</strong> ${email}</p>
      ${phone ? `<p><strong>Telefone:</strong> ${phone}</p>` : ''}
      ${project ? `<p><strong>Projeto:</strong> ${project}</p>` : ''}
      <p><strong>Mensagem:</strong></p>
      <pre style="white-space:pre-wrap">${message}</pre>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `Novo contato - ${name}`,
      html,
      replyTo: email,
    })

    return NextResponse.json({ message: 'E-mail enviado com sucesso!' }, { headers: corsHeaders })
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500, headers: corsHeaders })
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Método não permitido' }, { status: 405, headers: corsHeaders })
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders })
}


