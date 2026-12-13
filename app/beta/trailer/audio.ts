let pending:Promise<Blob>|undefined;
export function soundtrack(){
 return pending??=fetch("/beta/trailer/music").then(response=>{
  if(!response.ok)throw Error("Mix audio indisponibil");
  return response.blob()
 }).catch(e=>{pending=undefined;throw e})
}
