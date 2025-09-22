import bcrypt from 'bcrypt'

const password = "hello world"

const hash = await bcrypt.hash(password, 13)

console.log("Hash:", hash)