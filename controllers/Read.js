import fs from "node:fs"
const Read = (file) => {
  
  fs.readFile(file ,"utf8",(err,data)=>{

    if(err){
      return console.log(err)
    }
    console.log(data)
  })
}

export default Read