const {BrevoClient} = require('@getbrevo/brevo');

const client = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY
})

// console.log(process.env.BREVO_API_KEY)
const sendEmail = async (content)=> {
try{
   const response = await client.transactionalEmails.sendTransacEmail({
    sender:{
        name:'Facebook Clone',
        email:process.env.BREVO_EMAIL
    },
    subject:content.name,
    htmlContent:content.htmlContent,
    to:[{                                                                                   
        name:content.name,
        email:content.email
    }]
   })
   console.log('Email sent successfully: ', response.messageId)
}catch(err){
  console.log('Failed top send mail: ', err.message)
}
}
// sendEmail()

module.exports = sendEmail