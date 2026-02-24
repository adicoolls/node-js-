const fs = require('fs').promises;

async function readFileExample(){
    try{
        const data = await fs.readFile('myfile.txt', 'utf8');
        console.log('file content:', data);

    }catch(err){
        console.log('error reading file:', err);
    }
}
readFileExample();
console.log("hello world");
