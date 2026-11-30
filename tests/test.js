const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const base='https://quixi.example';const dir=path.join(__dirname,'../quixi/src');
function run(script,args,handler){const calls=[];const ctx=vm.createContext({Response:{success:(data,data2)=>({code:0,data,data2}),error:data=>({code:1,data})},fetch:(url)=>{calls.push(url);return handler(url)},load:(name)=>vm.runInContext(fs.readFileSync(path.join(dir,name),'utf8').replace('__QUIXI_ORIGIN__',base),ctx)});vm.runInContext(fs.readFileSync(path.join(dir,script+'.js'),'utf8'),ctx);return {result:JSON.parse(JSON.stringify(ctx.execute(...args))),calls};}
const ok=x=>({ok:true,json:()=>x}); const novel={slug:'test',title:'Test',authorName:'A',status:'COMPLETED',genres:[{name:'Fantasy',slug:'fantasy'}],publishedChapterCount:2};
let r=run('search',['a & b','abc+/='],url=>ok({data:[novel],hasMore:true,nextCursor:'next'}));assert.match(r.calls[0],/q=a%20%26%20b/);assert.match(r.calls[0],/cursor=abc%2B%2F%3D/);assert.equal(r.result.data[0].link,base+'/truyen/test');assert.equal(r.result.data2,'next');
r=run('detail',[base+'/truyen/test'],()=>ok(novel));assert.equal(r.result.data.ongoing,false);assert.equal(r.result.data.genres[0].input,'fantasy');
r=run('toc',[base+'/truyen/test'],url=>url.includes('cursor=')?ok({data:[{id:'1',title:'duplicate'},{id:'2',title:'Ngoại truyện'}],hasMore:false}):ok({data:[{id:'1',title:'Chương 1',isFree:true}],hasMore:true,nextCursor:'A'}));assert.deepEqual(r.result.data.map(x=>x.name),['Chương 1','Ngoại truyện']);assert.equal(r.calls.length,2);
r=run('toc',[base+'/truyen/test'],()=>ok({data:[],hasMore:true,nextCursor:'repeat'}));assert.equal(r.result.code,1);
r=run('chap',[base+'/api/v1/chapters/1'],()=>ok({chapter:{title:'One'},access:{type:'FULL',body:'A < B\n\n<script>',authorNote:'note'}}));assert.match(r.result.data,/A &lt; B/);assert.match(r.result.data,/&lt;script&gt;/);assert.equal(r.result.data2,'One');
r=run('chap',[base+'/api/v1/chapters/1'],()=>ok({chapter:{title:'One'},access:{type:'PREVIEW',preview:'no',priceQ:5}}));assert.equal(r.result.code,1);assert.match(r.result.data,/5 Q/);
r=run('chap',['https://evil.example/api/v1/chapters/1'],()=>{throw Error('unexpected')});assert.equal(r.calls.length,0);assert.equal(r.result.code,1);
r=run('catalog',['completed',''],url=>ok({data:[novel],hasMore:false}));assert.match(r.calls[0],/status=COMPLETED/);assert.equal(r.result.data2,'');
r=run('genre',[],()=>ok({data:[{name:'Fantasy',slug:'fantasy'}]}));assert.equal(r.result.data[0].script,'genre_items.js');
r=run('genre_items',['fantasy',''],()=>({ok:false,status:429}));assert.equal(r.result.code,1);assert.match(r.result.data,/giới hạn/);
console.log('10 mock scenarios passed');
