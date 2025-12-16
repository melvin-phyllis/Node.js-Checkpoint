import dotenv from "dotenv";
import nodemailer from "nodemailer";
dotenv.config()

const Sender = (
  from,
  to,
  subject,
  text,
  html
) => {

  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASSWORD,
    }
  });



  transporter.sendMail({
    from,
    to,
    subject,
    text,
    html
  }, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
    }
  });
}

export default Sender