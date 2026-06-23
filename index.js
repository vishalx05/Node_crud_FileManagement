const http=require("http")
const path=require("path")
const fs=require('fs')
const server=http.createServer((req,res)=>{
    const method=req.method;
    const root=__dirname;
    const location=path.join(root,'files','sample.txt')
    if(method==='POST'){
        const isFile=fs.existsSync(location)
        if(!isFile){

            fs.writeFileSync(location,'hello key hai')
            res.writeHead(200,{'content-type':'text/plain'})
            res.end("File created")
        }else{
            res.writeHead(409)
            res.end("file already exist")
        }
    }
    else if(method==='GET'){
        const isFile=fs.existsSync(location)
        if(isFile){

            const text=fs.readFileSync(location,'utf-8')
            res.writeHead(200,{'content-type':'text/plain'})
            res.end(text)
        }else{
            res.writeHead(404)
            res.end("file not found")
        }

    }
    else if(method==='PUT' || method==='PATCH'){
        fs.appendFileSync(location,'welcome hai')
        res.writeHead(200,{'content-type':'text/plain'})
        res.end('file updated')
    }
    else if(method==='DELETE'){
        const isFile=fs.existsSync(location)
        if(isFile){

            fs.unlinkSync(location);
            res.writeHead(405,{'content-type':'text/plain'})
            res.end("file deleted")
        }
        else{
            res.writeHead(404)
            res.end("file not found")
        }
    }else{
        res.writeHead(405,{'content-type':"text/plain"})
        res.end("method not allowed")
    }

})

server.listen(8080,()=>console.log("server is running 8080"))