import express from "express"
import { transporter } from "../config/mailer.js"

const router = express.Router()

router.post("/contact", async (req, res) => {
  const { name, email, subject, message } = req.body

  try {
    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: subject || "New Contact Message",
      html: `
        <h3>New Contact Request</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `
    })

    res.status(200).json({ message: "Email sent successfully" })
  } catch (error) {
    res.status(500).json({ message: "Email failed", error })
  }
})

export default router