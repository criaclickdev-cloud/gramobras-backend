# Gramobras Backend (Next.js API)

## Rodar localmente

```bash
npm install
npm run dev
```

Servidor: http://localhost:3001

## Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto (`gramobras-backend-master/`) com as seguintes credenciais:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASS=sua-senha-de-aplicativo
EMAIL_FROM=seu-email@gmail.com
EMAIL_TO=comercial@gramobras.com.br
```

### Como obter as credenciais:

#### **Para Gmail:**
1. **SMTP_HOST**: `smtp.gmail.com`
2. **SMTP_PORT**: `587`
3. **SMTP_USER**: Seu endereço de email completo (ex: `seuemail@gmail.com`)
4. **SMTP_PASS**: Senha de aplicativo do Gmail
   - Acesse: https://myaccount.google.com/apppasswords
   - Crie uma senha de aplicativo para "E-mail"
   - Use essa senha de 16 caracteres (sem espaços)
5. **EMAIL_FROM**: Mesmo email usado em SMTP_USER
6. **EMAIL_TO**: Email onde deseja receber as mensagens de contato

#### **Para Outlook/Hotmail:**
1. **SMTP_HOST**: `smtp-mail.outlook.com`
2. **SMTP_PORT**: `587`
3. **SMTP_USER**: Seu email completo (ex: `seuemail@outlook.com`)
4. **SMTP_PASS**: Senha da conta ou senha de aplicativo
5. **EMAIL_FROM**: Mesmo email usado em SMTP_USER
6. **EMAIL_TO**: Email de destino

#### **Para outros provedores:**
- Consulte a documentação do seu provedor de email para obter as configurações SMTP

## Endpoint

POST `/api/contact`

Exemplo de body:

```
{
  "name": "Nome",
  "email": "email@dominio.com",
  "phone": "(28) 99999-9999",
  "project": "Cozinha",
  "message": "Mensagem"
}
```


