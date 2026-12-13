// 156 quarter notes at 104 BPM. The local clock restarts on every cut.
export const beat=60/104;
export const cuts=[0,12,26.5,37.75,41.25,46.5,51.5,56.75,62,67.25,84.5,100,107.25,118.25,128.25,147.25,156];
export function position(ms:number){
 const pulse=ms/1000/beat;
 let k=0;
 while(k<15&&pulse>=cuts[k+1])k++;
 return {k,pulse,local:pulse-cuts[k],sec:ms/1000}
}
