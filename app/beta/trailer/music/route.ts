import {readFile} from "node:fs/promises";
import path from "node:path";
export const dynamic = "force-static";
export async function GET(){
 const file=await readFile(path.join(process.cwd(),"app/beta/trailer/sound/mix.wav"));
 return new Response(new Uint8Array(file),{headers:{"Content-Type":"audio/wav","Cache-Control":"public,max-age=3600"}});
}
