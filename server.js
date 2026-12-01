import express from 'express';
import nodemailer from 'nodemailer';
import bodyParser from 'body-parser';
import cors from 'cors';
import { google } from 'googleapis';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const OAuth2 = google.auth.OAuth2;
const oauth2Client = new OAuth2(
  'CLIENT_ID', // Reemplaza con tu CLIENT_ID
  'CLIENT_SECRET', // Reemplaza con tu CLIENT_SECRET
  'https://developers.google.com/oauthplayground' // URL de redireccionamiento
);

oauth2Client.setCredentials({
  refresh_token: 'REFRESH_TOKEN' // Reemplaza con tu REFRESH_TOKEN
});

const accessToken = oauth2Client.getAccessToken();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: 'fisicweb01@gmail.com',
    clientId: 'CLIENT_ID',
    clientSecret: 'CLIENT_SECRET',
    refreshToken: 'REFRESH_TOKEN',
    accessToken: accessToken,
  },
});

app.post('/send', (req, res) => {
  const { name, email, message } = req.body;

  const mailOptions = {
    from: email,
    to: 'fisicweb01@gmail.com', // tu correo
    subject: 'Nuevo mensaje del formulario de contacto',
    text: `
      Nombre: ${name}
      Correo: ${email}
      Mensaje: ${message}
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error al enviar el correo:', error);
      return res.status(500).send(error.toString());
    }
    console.log('Correo enviado:', info.response);
    res.status(200).send('Correo enviado: ' + info.response);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
