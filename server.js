const express = require("express")
const fs = require("fs")
const nodemailer = require("nodemailer")
const app = express()
const dotenv = require("dotenv")
const jsdom = require("jsdom")
const { JSDOM } = jsdom
const port = 3000

dotenv.config()
app.set("view engine", "ejs")

const emailUser = process.env.EMAIL_USER
const emailPass = process.env.EMAIL_PASS

app.set("views", __dirname + "/views")

app.get("/", (req, res) => {
  res.render("index")
})

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, 
  auth: {
    user: emailUser,
    pass: emailPass,
  },
});
app.post("/send-email", (req, res) => {
  fs.readFile("views/db.json", "utf-8", (err, data) => {
    res.send(
      err
        ? res
            .status(404)
            .json({ status: 404, msg: " data atau path tidak di temukan" })
        : data
    );

    const dataParse = JSON.parse(data)

    const mailOptions = {
      to: dataParse.to,
      subject: dataParse.subject,
      text: dataParse.text,
    };

    transporter.sendMail(mailOptions,(err,info) => {
      if(err) {
        console.log(err)
        return res.status(505).json({"msg" : "error sending message",})
      }
      console.log({"status" : 200,
         "msg" : "berhasil terkirim"
        }, info.response)
      res.json({status: 200, msg: "email terkirim bos"})
    })

  })
})


const codeOtp = Math.floor(Math.random() *10000)
const emailOtp = document.getElementById("emailOtp")
emailOtp.stringify()
console.log(emailOtp)
const datas = 
  {
  "to": emailOtp.value,
  "subject": "Halo ini dia code OTP anda berlaku 5 menit",
  "text": codeOtp
}
const jsonData = JSON.stringify(datas, null, 2);


fs.writeFile("views/db.json", jsonData,'utf-8', (err) => {
  if(err) {
    console.log(err, "something went wrong /:")
  }
  const readDom = fs.readFile("views/index.ejs",'utf-8')
  const dom = new JSDOM(readDom)
  const inputVal = dom.window.document.getElementById("codeOtp")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

fetch("http://localhost:3000/send-email", { method: "POST" })
  .then((res) => res.json())
  .then((data) => console.log(data))
  .then((err) => console.log(err))
