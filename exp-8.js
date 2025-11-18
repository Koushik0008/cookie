const http = require('http');
let refresh = 0;

http.createServer((req, res) => {
    if (req.url === '/set') {
        res.setHeader("Set-Cookie", "user=john");
        res.end("set-cookie");
    } else if (req.url === '/get') {
        refresh++;
        res.end("cookies from the browser: " + (req.headers.cookie || 'none'));
        console.log('refreshed ' + refresh + ' times');
    } else {
        res.end("/set or /get first");
    }
}).listen(3000, () => {
    console.log("Cookie server running on port 3000");
});


const hƩp=require('hƩp');
const session={};
let sessioncount=0;
let getsession=0;
hƩp.createServer((req,res)=>{
 if(req.url==='/set')
 {
 const sid=sessioncount++;
 session[sid]='john';
 res.setHeader("Set-Cookie", "sid=" + sid);
 res.end("session has set");
 }else if(req.url==='/get')
 {
 res.end("session user:"+session[getsession++]||'none');
 console.log('session accessed '+getsession+'Ɵmes');
 }else
 {
 res.end("/set or /get");
 }
}).listen(3000); 
