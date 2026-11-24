const nodeMailer=require("nodemailer");

const sendEmail=async (to,subject,text)=>{
    const transporter=nodeMailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
        }
    });

    const mailOptions={
        from:process.env.EMAIL_USER,
        to:to,
        subject:subject,
        text:text
    };

    await transporter.sendMail(mailOptions);

}
module.exports=sendEmail