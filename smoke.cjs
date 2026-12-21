const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
try{
 const page=await browser.newPage();page.setDefaultTimeout(15000);
 const errors=[];page.on('pageerror',err=>errors.push(err.message));
 await page.goto(require('node:url').pathToFileURL(process.cwd()+'/NineOne.html').href);
 const files=await page.evaluate(async()=>{
 const buf=new Float32Array(96000);for(let i=0;i<buf.length;i++)buf[i]=.2*Math.sin(i*.1);
 const wave=new Blob([wavBytes({length:buf.length,sampleRate:48000,getChannelData:()=>buf})]);
 const canvas=document.createElement('canvas');canvas.width=320;canvas.height=240;
 const stream=canvas.captureStream(20),rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8'}),chunks=[];
 rec.ondataavailable=e=>chunks.push(e.data);const done=new Promise(r=>rec.onstop=r);
 rec.start();
 for(let i=0;i<15;i++){const g=canvas.getContext('2d');g.fillStyle='rgb('+i*15+',50,80)';g.fillRect(0,0,320,240);await new Promise(r=>setTimeout(r,55))}
 rec.stop();await done;
 const file=async b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)});
 return [await file(wave),await file(new Blob(chunks))];
 });
 for(const [id,name,data,mimeType] of [['vo','voice.wav',files[0],'audio/wav'],['bg','music.wav',files[0],'audio/wav'],['vid','clip.webm',files[1],'video/webm']]){
 await page.setInputFiles('#'+id,{name,mimeType,buffer:Buffer.from(data,'base64')});
 await page.waitForFunction(()=>!busy);console.log(await page.innerText('#msg'));
 }
 assert.equal(await page.evaluate(()=>clips.length),1);
 await page.click('#play');await page.waitForFunction(()=>pos>.05);await page.click('#stop');
 for(const id of ['wav','export']){
 const waiting=page.waitForEvent('download');await page.click('#'+id);const dl=await waiting;
 assert.ok(require('node:fs').statSync(await dl.path()).size>1000);console.log(dl.suggestedFilename());
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
