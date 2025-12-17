const fs = require('fs');
////blocking, synchronous way
// const txtIn = fs.readFileSync('./final/txt/input.txt','utf-8');
// console.log(txtIn);
// const txtOut = `This is what we know about the avocado:${txtIn} \n Created on ${new Date()}`;
// fs.writeFileSync('./final/txt/output.txt', txtOut);
// console.log('File witten sucessfully');

////non-blocking, asynchronous way
// fs.readFile('./final/txt/start.txt','utf-8',(err,data)=>{
//     if(err) return console.log('Error! 💥');
//     console.log(data);
//     fs.readFile(`./final/txt/${data}.txt`,'utf-8',(err,data2)=>{
//         if(err) return console.log('Error! 💥');
//         console.log(data2);
//         fs.readFile(`./final/txt/append.txt`,'utf-8',(err,data3)=>{
//             if(err) return console.log('Error! 💥');
//             console.log(data3);
//             fs.writeFile(`./final/txt/final1.txt`,`${data2}\n${data3}`,'utf-8',err=>{
//                 console.log('Your final file has been written')
//             })
//         })
//     })
// })
// console.log('Will read file!');

//////routing
const http = require('http');
const url = require('url');


const data = fs.readFileSync(`${__dirname}/final/dev-data/data.json`,'utf-8');
const dataObj = JSON.parse(data);
const tempOverview = fs.readFileSync(`${__dirname}/final/templates/template-overview.html`,'utf-8');
const tempCard = fs.readFileSync(`${__dirname}/final/templates/template-card.html`,'utf-8');
const tempProduct = fs.readFileSync(`${__dirname}/final/templates/template-product.html`,'utf-8');

const replaceTemplate =(temp,product)=>{
    let output = temp.replace(/{%PRODUCTNAME%}/g,product.productName);
    output = output.replace(/{%IMAGE%}/g,product.image);
    output = output.replace(/{%QUANTITY%}/g,product.quantity);
    output = output.replace(/{%PRICE%}/g,product.price);
    output = output.replace(/{%ID%}/g,product.id);
    output = output.replace(/{%FROM%}/g,product.from);
    output = output.replace(/{%NUTRIENTS%}/g,product.nutrients)
    output = output.replace(/{%DESCRIPTION%}/g,product.description)
    
    if(!product.organic) output = output.replace(/{%NOT_ORGANIC%}/g,'not-organic');
  return output;
}


const server =http.createServer((req,res)=>{
    const {query,pathname}=url.parse(req.url,true);
    console.log(req.url);
    ///overview page
    if(pathname ==='/' || pathname ==='/overview'){
       res.writeHead(200,{
        'content-type': 'text/html'
       })

   const cardHtml = dataObj.map(element=>  replaceTemplate(tempCard,element)).join('')

     const output = tempOverview.replace('{%PRODUCT_CARDS%}',cardHtml);
       res.end(output)
    }

    ///product
    else if(pathname ==='/product'){
         res.writeHead(200,{
        'content-type': 'text/html'
       })
        console.log(query.id)
        const product = dataObj[query.id]
        
        const output = replaceTemplate(tempProduct,product);
        res.end(output);
        
    }
    //api
    else if (pathname === '/api'){
//     const DataApi = fs.readFile(`${__dirname}/final/dev-data/data.json`,'utf-8',(err,data)=>{
//     const productData = JSON.parse(data);
//     res.writeHead(200,{
//         'Content-type': 'application/json'
//     })
//     res.end(data)
// })
    res.writeHead(200,{
      'Content-type':'application/json'
     })
    res.end(data);
    }
      
    ///page not found
        else{
        res.writeHead(404,{
            'Content-type' : 'text/html',
            'my-own-header' : 'hello-world'
        })
        res.end('<h1> Page not found </h1>');
    }
//    res.end('hello his is side from server');
})

server.listen(8000,'127.0.0.1',()=>{
    console.log('listining on port 8000');
})
