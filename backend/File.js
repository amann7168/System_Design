const fs = require('fs')
const path = require('path')
const { fileURLToPath } = require('url')


const Posts_File = path.join(__dirname, 'Posts.json')


const readFile = ()=>{
    if(!fs.existsSync(Posts_File)){
        fs.writeFileSync(Posts_File, JSON.stringify([]))
    }
    return JSON.parse(fs.readFileSync(Posts_File, 'utf-8'))

}


const writeFile = (data)=>{
    fs.writeFileSync(Posts_File, JSON.stringify(data,null,2))
}


module.exports = {readFile, writeFile}
