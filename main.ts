import {readdirSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
// Longest palindromic substring length per line, Manacher O(n) per line.
function longest(s:string):number{
  const n=s.length;
  if(n<2)return n;
  // odd radii
  const d1=new Int32Array(n);
  let l=0,r=-1,best=1;
  for(let i=0;i<n;i++){
    let k=i>r?1:Math.min(d1[l+r-i],r-i+1);
    while(i-k>=0&&i+k<n&&s[i-k]===s[i+k])k++;
    d1[i]=k--;
    if(i+k>r){l=i-k;r=i+k;}
    if(2*k+1>best)best=2*k+1;
  }
  // even radii
  const d2=new Int32Array(n);
  l=0;r=-1;
  for(let i=0;i<n;i++){
    let k=i>r?0:Math.min(d2[l+r-i+1],r-i+1);
    while(i-k-1>=0&&i+k<n&&s[i-k-1]===s[i+k])k++;
    d2[i]=k--;
    if(i+k>r){l=i-k-1;r=i+k;}
    if(2*(k+1)>best)best=2*(k+1);
  }
  return best;
}
const name=readdirSync("/input")[0];
const lines=readFileSync("/input/"+name,"utf8").split("\n");
if(lines.length&&lines[lines.length-1]==="")lines.pop();
const out=lines.map(longest);
mkdirSync("/output",{recursive:true});
writeFileSync("/output/"+name.replace(/\.in$/,".out"),out.join("\n")+"\n");
