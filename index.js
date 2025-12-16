import http from "http"
import Sender from "./controllers/email-sender.js"
import generate_password from "./controllers/generate-password.js"
import hello from "./controllers/hello-world.js"
import Read from "./controllers/Read.js"
import Write from "./controllers/Write.js"

const server = http.createServer((req, res) => {

  const path = "welcome.txt"
  const input = "Hello Node"

  // console.log() de HELLO worl
  hello("HELLO WORLD")

  
  Write(path, input)

  Read(path)

  generate_password()


  // pour l'nvoi de mail
  Sender(
    "melvin akou dev full-stack",
    "ranbir.yohannes@flyovertrees.com",
    "Test send nodemailer",
    "send ok",
    "<h1>Hello Node!!!!</h1>"
  )
  res.end('<h1>Hello Node!!!!</h1>\n')

})

server.listen(3500, (req, res) => {
  console.log("server lancer sur le port 3500")
})