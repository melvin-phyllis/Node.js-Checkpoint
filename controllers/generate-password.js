import generator from 'generate-password';



const generate_password = () => {

  const password = generator.generate({
    length: 10,
    numbers: true
  })

  console.log(password)
}

export default generate_password