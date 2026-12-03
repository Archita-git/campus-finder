const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
   service: "gmail",
   auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
   }
});

const sendMatchEmail = async (
   recipientEmail,
   finderContact,
   itemName
)=>{
   await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipientEmail,
      subject: "Possible Match Found!",
      html: `
         <h2>Possible Match Found</h2>

         <p>Your item may have been found:</p>

         <b>${itemName}</b>

         <p>Finder Contact:</p>

         <b>${finderContact}</b>
      `
   });
};

module.exports = sendMatchEmail;