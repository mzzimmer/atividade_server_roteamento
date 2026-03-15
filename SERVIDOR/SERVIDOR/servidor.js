const http=require('http');
const fs=require('fs');
let port=3000;
let host='localhost';

const server=http.createServer((req,res)=>{
    //header
    res.setHeader('content-type','text/html','text/css');

    //roteamento
    let html_page="";

    switch(req.url){

        case'/inicio':
        html_page='inicio.html'
        res.statusCode=200
        break;

        case'/sabor':
        html_page='sabor.html'
        res.statusCode=200
        break;
        
        case'/localizacao':
        html_page='localizacao.html'
        res.statusCode=200
        break;

        default:
            html_page='erro.html'
            res.statusCode=404
            break;
        
    }
    // preparar a pagina
    fs.readFile('./HTML/'+html_page,(err,data)=>{

        if(err){
            console.log('erro');
            res.statusCode=404;
            res.end();
        }
        else{
            res.write(data);
            res.end();
        }
    })
})

server.listen(port,host,()=>{
    console.log('servidor ligado!!')
})

