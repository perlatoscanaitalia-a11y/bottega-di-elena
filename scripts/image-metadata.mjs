import fs from 'node:fs';
import path from 'node:path';
const cache=new Map();
/** Read intrinsic dimensions at build time; never modify the photograph. */
export function imageMetadata(src, publicDir=path.resolve('public')) {
  if(!src||!src.startsWith('/'))return undefined;
  const file=path.resolve(publicDir,'.'+decodeURIComponent(src.split(/[?#]/)[0]));
  if(!file.startsWith(path.resolve(publicDir)+path.sep))throw Error('Image outside public directory');
  if(cache.has(file))return cache.get(file);
  const b=fs.readFileSync(file);let width,height;
  if(b.toString('ascii',1,4)==='PNG'){width=b.readUInt32BE(16);height=b.readUInt32BE(20);}
  else if(b.toString('ascii',8,12)==='WEBP'){
    for(let o=12;o+8<b.length;){const type=b.toString('ascii',o,o+4),n=b.readUInt32LE(o+4),p=o+8;
      if(type==='VP8X'){width=1+b.readUIntLE(p+4,3);height=1+b.readUIntLE(p+7,3);break;}
      if(type==='VP8 '){width=b.readUInt16LE(p+6)&16383;height=b.readUInt16LE(p+8)&16383;break;}
      if(type==='VP8L'){const bits=b.readUInt32LE(p+1);width=(bits&16383)+1;height=((bits>>>14)&16383)+1;break;}
      o=p+n+(n%2);
    }
  }else if(b[0]===255&&b[1]===216){
    for(let o=2;o+8<b.length;){if(b[o]!==255){o++;continue;}const marker=b[o+1];if(marker===216||marker===217){o+=2;continue;}const n=b.readUInt16BE(o+2);if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)){height=b.readUInt16BE(o+5);width=b.readUInt16BE(o+7);break;}if(n<2)break;o+=2+n;}
  }
  if(!width||!height)throw Error('Unsupported or invalid image: '+src);
  const result={width,height};cache.set(file,result);return result;
}
