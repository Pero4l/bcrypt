import bcrypt from 'bcrypt'

const password = "hello world"

const hash = await bcrypt.hash(password, 13)

console.log("Hash:", hash)


const isMatch = await bcrypt.compare(password, hash)

console.log("Do they match?", isMatch)