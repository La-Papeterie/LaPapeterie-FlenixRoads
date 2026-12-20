const fs=require('fs'),z=require('zlib');
function read(f){const b=fs.readFileSync(f);let p=8,idat=[],w,h,ct,bd,pal,trns;while(p<b.length){const n=b.readUInt32BE(p),t=b.toString('ascii',p+4,p+8),d=b.subarray(p+8,p+8+n);if(t=='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);bd=d[8];ct=d[9]}if(t=='IDAT')idat.push(d);if(t=='PLTE')pal=d;if(t=='tRNS')trns=d;p+=12+n}
const raw=z.inflateSync(Buffer.concat(idat)),ch={0:1,2:3,3:1,4:2,6:4}[ct],bpp=Math.max(1,ch*bd/8),st=Math.ceil(w*ch*bd/8),o=Buffer.alloc(st*h);
for(let y=0;y<h;y++){const ft=raw[y*(st+1)];for(let x=0;x<st;x++){let v=raw[y*(st+1)+1+x];const a=x>=bpp?o[y*st+x-bpp]:0,u=y?o[(y-1)*st+x]:0,c=y&&x>=bpp?o[(y-1)*st+x-bpp]:0;if(ft==1)v+=a;else if(ft==2)v+=u;else if(ft==3)v+=(a+u)>>1;else if(ft==4){const q=a+u-c,pa=Math.abs(q-a),pb=Math.abs(q-u),pc=Math.abs(q-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?u:c}o[y*st+x]=v&255}}
const px=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(ct==6)px.push([...o.subarray(y*st+x*4,y*st+x*4+4)]);else if(ct==3){const i=(o[y*st+Math.floor(x*bd/8)]>>(8-bd-(x*bd)%8))&((1<<bd)-1);px.push([pal[i*3],pal[i*3+1],pal[i*3+2],trns&&i<trns.length?trns[i]:255])}else throw 'ct '+ct}
return{w,h,ct,px}}
module.exports=read;
