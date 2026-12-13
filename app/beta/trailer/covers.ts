import cover0 from "@/components/beta/master/00.jpg";
import cover1 from "@/components/beta/master/01.jpg";
import cover2 from "@/components/beta/master/02.jpg";
import cover3 from "@/components/beta/master/03.jpg";
import cover4 from "@/components/beta/master/04.jpg";
import cover5 from "@/components/beta/master/05.jpg";
import cover6 from "@/components/beta/master/06.jpg";
import cover7 from "@/components/beta/master/07.jpg";
import cover8 from "@/components/beta/master/08.jpg";
import cover9 from "@/components/beta/master/09.jpg";
import cover10 from "@/components/beta/master/10.jpg";
import cover11 from "@/components/beta/master/11.jpg";
import cover12 from "@/components/beta/master/12.jpg";
import cover13 from "@/components/beta/master/13.jpg";
import cover14 from "@/components/beta/master/14.jpg";
import cover15 from "@/components/beta/master/15.jpg";
import cover16 from "@/components/beta/master/16.jpg";
import cover17 from "@/components/beta/master/17.jpg";
import cover18 from "@/components/beta/master/18.jpg";
import cover19 from "@/components/beta/master/19.jpg";
import cover20 from "@/components/beta/master/20.jpg";
import cover21 from "@/components/beta/master/21.jpg";
import cover22 from "@/components/beta/master/22.jpg";
import cover23 from "@/components/beta/master/23.jpg";
import cover24 from "@/components/beta/master/24.jpg";
import cover25 from "@/components/beta/master/25.jpg";
import cover26 from "@/components/beta/master/26.jpg";
import cover27 from "@/components/beta/master/27.jpg";
import cover28 from "@/components/beta/master/28.jpg";
import cover29 from "@/components/beta/master/29.jpg";
import cover30 from "@/components/beta/master/30.jpg";
import cover31 from "@/components/beta/master/31.jpg";
import cover32 from "@/components/beta/master/32.jpg";
import cover33 from "@/components/beta/master/33.jpg";
import cover34 from "@/components/beta/master/34.jpg";
import cover35 from "@/components/beta/master/35.jpg";

// High resolution stills from the same 36 video IDs as the supplied season.
const originals:Record<string,string>={
  "https://i.ytimg.com/vi/3fxDOOWqriM/hqdefault.jpg":cover0.src,
  "https://i.ytimg.com/vi/bBFljUpM00c/hqdefault.jpg":cover1.src,
  "https://i.ytimg.com/vi/QRFpztsNqac/hqdefault.jpg":cover2.src,
  "https://i.ytimg.com/vi/I9l9iLxFd30/hqdefault.jpg":cover3.src,
  "https://i.ytimg.com/vi/D3XAhv_PkN0/hqdefault.jpg":cover4.src,
  "https://i.ytimg.com/vi/0QW1VZZCiNI/hqdefault.jpg":cover5.src,
  "https://i.ytimg.com/vi/lpfzd93F5Pg/hqdefault.jpg":cover6.src,
  "https://i.ytimg.com/vi/Q2D3dcmoTNs/hqdefault.jpg":cover7.src,
  "https://i.ytimg.com/vi/ECYs_KaXSHw/hqdefault.jpg":cover8.src,
  "https://i.ytimg.com/vi/VLyVaH59f4Q/hqdefault.jpg":cover9.src,
  "https://i.ytimg.com/vi/QLU84Qssj_0/hqdefault.jpg":cover10.src,
  "https://i.ytimg.com/vi/y7Pxm-IqJIU/hqdefault.jpg":cover11.src,
  "https://i.ytimg.com/vi/XtSGIjm9CL8/hqdefault.jpg":cover12.src,
  "https://i.ytimg.com/vi/qmpf3twWyjU/hqdefault.jpg":cover13.src,
  "https://i.ytimg.com/vi/kjsIlfQltgA/hqdefault.jpg":cover14.src,
  "https://i.ytimg.com/vi/l-pPB7DuagU/hqdefault.jpg":cover15.src,
  "https://i.ytimg.com/vi/2oATDk6BCXE/hqdefault.jpg":cover16.src,
  "https://i.ytimg.com/vi/0i97Vxg923Q/hqdefault.jpg":cover17.src,
  "https://i.ytimg.com/vi/IqaxmXLFlHU/hqdefault.jpg":cover18.src,
  "https://i.ytimg.com/vi/K0Ji2yxwtR8/hqdefault.jpg":cover19.src,
  "https://i.ytimg.com/vi/eellAyFhCUQ/hqdefault.jpg":cover20.src,
  "https://i.ytimg.com/vi/bAJBHwqV0mE/hqdefault.jpg":cover21.src,
  "https://i.ytimg.com/vi/E2GrSLHu4TE/hqdefault.jpg":cover22.src,
  "https://i.ytimg.com/vi/HYea1vvI91g/hqdefault.jpg":cover23.src,
  "https://i.ytimg.com/vi/C4FJ7wlcDuc/hqdefault.jpg":cover24.src,
  "https://i.ytimg.com/vi/iO8hFhYgOfw/hqdefault.jpg":cover25.src,
  "https://i.ytimg.com/vi/PlK71Q20ips/hqdefault.jpg":cover26.src,
  "https://i.ytimg.com/vi/ngkXif17By0/hqdefault.jpg":cover27.src,
  "https://i.ytimg.com/vi/g9AQqKuFMxM/hqdefault.jpg":cover28.src,
  "https://i.ytimg.com/vi/adCZkkQFxCc/hqdefault.jpg":cover29.src,
  "https://i.ytimg.com/vi/WZ1fFSQQqSU/hqdefault.jpg":cover30.src,
  "https://i.ytimg.com/vi/CekAMswmChc/hqdefault.jpg":cover31.src,
  "https://i.ytimg.com/vi/6kM7ght_Bw0/hqdefault.jpg":cover32.src,
  "https://i.ytimg.com/vi/2qIPZSljVzo/hqdefault.jpg":cover33.src,
  "https://i.ytimg.com/vi/qXoGofFa05g/hqdefault.jpg":cover34.src,
  "https://i.ytimg.com/vi/DtXhexh0g2s/hqdefault.jpg":cover35.src,
};
export function localCopy<T>(data:T):T{
 return JSON.parse(JSON.stringify(data,(_,value)=>typeof value==="string"?(originals[value]??value):value));
}
