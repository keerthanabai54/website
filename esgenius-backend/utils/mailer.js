import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: 'esgeniustechsolutions@gmail.com',
    pass: 'kdvnhedoplkhpxhh', // Use App Password from Gmail
  },
});

export default async function sendEmail({ to, subject, text }) {
  await transporter.sendMail({
    from: '"ESGenius Website" <esgeniustechsolutions@gmail.com>',
    to,
    subject,
    text,
  });
}
