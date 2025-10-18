const os= require ('os')

//info about current user
const user= os.userInfo()
console.log(user)
//method return system uptime
console.log(`The system is up for ${os.uptime} seconds`)

const currentOs={
  name:os.type(),
  release:os.release(),
  totalMem:os.totalmem(),
  freeMem:os.freemem(),
}
console.log(currentOs)