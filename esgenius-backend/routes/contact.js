import express from 'express';
import sendEmail from '../utils/mailer.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const {
    name,
    email,
    phone,
    designation,
    plan,
    message,
    company,
  } = req.body;

  // Determine if the request is for a payment plan or ESG assessment
  let subject = '';
  let text = '';

  if (plan && phone && designation) {
    // Handle payment plan inquiry
    subject = `📢 New Payment Plan Request: ${plan}`;
    text = `
      Name: ${name}
      Email: ${email}
      Phone: ${phone}
      Designation: ${designation}
      Selected Plan: ${plan}
      Message: ${message || 'N/A'}
    `;
  } else {
    // Handle ESG assessment request
    subject = `📝 ESG Assessment Request`;
    text = `
      Name: ${name}
      Email: ${email}
      Company: ${company || 'N/A'}
      ESG Compliance Needs: ${message || 'N/A'}
    `;
  }

  try {
    await sendEmail({
      to: 'esgeniustechsolutions@gmail.com',
      subject,
      text,
    });

    res.status(200).json({ message: 'Your request was sent successfully!' });
  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({ message: 'Failed to send request. Try again later.' });
  }
});

export default router;
