
import fs from "node:fs"

const Write = (file,data) => {

  fs.writeFile(file, data, (err, data) => {
    if (err) {
      return console.log(err)
    } else if(data){
      console.log("fichier cree avec succes")
    }
  })

}

export default Write