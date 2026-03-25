"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const GLITCH_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*?<>/\\|";

const GLITCH_COLORS = [
  "#ffffff","#ffffff","#ffffff","#f0f0f0",
  "#dddddd","#cccccc","#E01B22","#ff6b6b","#ffd700",
];

interface Cell { char: string; visible: boolean }

interface Props {
  src: string;
  cols?: number;
  rows?: number;
  /** [startX, startY, width, height] as fractions of image size */
  crop?: [number, number, number, number];
}

export default function AsciiPortrait({
  src,
  cols = 90,
  rows = 118,
  crop = [0.42, 0.0, 0.52, 0.97],
}: Props) {
  const [cells,      setCells]      = useState<Cell[][]>([]);
  const [glitch,     setGlitch]     = useState(false);
  const [glitchGrid, setGlitchGrid] = useState<{char:string;color:string}[][]>([]);
  const generated   = useRef(false);
  const glitchTimer = useRef<ReturnType<typeof setInterval>|null>(null);

  // ── Parallax / 3-D tilt ──────────────────────────────────────────────────
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx,{stiffness:55,damping:20});
  const sy = useSpring(my,{stiffness:55,damping:20});
  const tx = useTransform(sx,[-0.5,0.5],[30,-30]);
  const ty = useTransform(sy,[-0.5,0.5],[20,-20]);
  const ry = useTransform(sx,[-0.5,0.5],[6,-6]);
  const rx = useTransform(sy,[-0.5,0.5],[-4,4]);

  useEffect(()=>{
    const h=(e:MouseEvent)=>{
      mx.set(e.clientX/window.innerWidth -0.5);
      my.set(e.clientY/window.innerHeight-0.5);
    };
    window.addEventListener("mousemove",h);
    return()=>window.removeEventListener("mousemove",h);
  },[mx,my]);

  // ── Image → ASCII (focus/sharpness-based) ────────────────────────────────
  useEffect(()=>{
    if(generated.current) return;
    generated.current=true;

    const img=new window.Image();
    img.src=src;
    img.onload=()=>{
      // Draw at 8× resolution so we can compute local std-dev per cell
      const S=8;
      const W=cols*S, H=rows*S;
      const hc=document.createElement("canvas");
      hc.width=W; hc.height=H;
      const hx=hc.getContext("2d")!;

      const [fx,fy,fw,fh]=crop;
      // No filter here — we want raw pixel values for accurate std-dev
      hx.drawImage(img,
        fx*img.naturalWidth, fy*img.naturalHeight,
        fw*img.naturalWidth, fh*img.naturalHeight,
        0,0,W,H);

      const hd=hx.getImageData(0,0,W,H).data;

      const lum=(px:number,py:number)=>{
        const i=(py*W+px)*4;
        return(hd[i]*0.299+hd[i+1]*0.587+hd[i+2]*0.114)/255;
      };

      const grid:Cell[][]=[];

      for(let y=0;y<rows;y++){
        const row:Cell[]=[];
        for(let x=0;x<cols;x++){
          // Sample S×S block
          let sum=0,sumSq=0;
          let rSum=0,gSum=0,bSum=0;
          const n=S*S;
          for(let dy=0;dy<S;dy++){
            for(let dx=0;dx<S;dx++){
              const px=x*S+dx, py=y*S+dy;
              const i=(py*W+px)*4;
              const l=(hd[i]*0.299+hd[i+1]*0.587+hd[i+2]*0.114)/255;
              sum+=l; sumSq+=l*l;
              rSum+=hd[i]; gSum+=hd[i+1]; bSum+=hd[i+2];
            }
          }
          const mean=sum/n;
          const stddev=Math.sqrt(Math.max(0,sumSq/n-mean*mean));
          const avgR=rSum/n, avgG=gSum/n, avgB=bSum/n;

          // Skin tone detection: R > G > B, mid-bright
          const isSkin = avgR>100 && avgR>avgG && avgG>avgB
                       && avgR-avgB>20 && mean>0.25 && mean<0.85;

          // Sharp = in-focus foreground (Hayden)
          // OR skin tone = face/hands even if smooth
          // OR very dark (hair) inside a sharp region
          const sharp   = stddev > 0.048;
          const skinPx  = isSkin && stddev > 0.015;

          let char=" ";
          if(sharp || skinPx){
            if(mean>0.72)      char=(x+y)%2===0?"0":"1";
            else if(mean>0.50) char=(x*2+y)%3===0?"0":(x+y*3)%3===0?"1":" ";
            else if(mean>0.30) char=(x+y)%5===0?"0":" ";
            else if(mean>0.12) char=(x*3+y*5)%9===0?".": " ";
          }

          row.push({char, visible: char!==" "});
        }
        grid.push(row);
      }
      setCells(grid);
    };
  },[src,cols,rows,crop]);

  // ── Glitch toggle ─────────────────────────────────────────────────────────
  const startGlitch=useCallback(()=>{
    if(!cells.length) return;
    setGlitch(true);
    const scramble=()=>{
      setGlitchGrid(cells.map(row=>row.map(c=>({
        char: c.visible
          ? GLITCH_CHARS[Math.floor(Math.random()*GLITCH_CHARS.length)]
          : " ",
        color: GLITCH_COLORS[Math.floor(Math.random()*GLITCH_COLORS.length)],
      }))));
    };
    scramble();
    glitchTimer.current=setInterval(scramble,55);
  },[cells]);

  const stopGlitch=useCallback(()=>{
    setGlitch(false);
    if(glitchTimer.current){clearInterval(glitchTimer.current);glitchTimer.current=null;}
  },[]);

  const toggle=useCallback(()=>glitch?stopGlitch():startGlitch(),[glitch,startGlitch,stopGlitch]);

  const PRE:React.CSSProperties={
    fontFamily:"'Courier New',Courier,monospace",
    fontSize:"6.5px",
    lineHeight:"1.18",
    userSelect:"none",
    whiteSpace:"pre",
    letterSpacing:"0.04em",
  };

  return(
    <div style={{perspective:"900px",cursor:"pointer"}} onClick={toggle}>
      <motion.div style={{x:tx,y:ty,rotateY:ry,rotateX:rx}}>
        {glitch?(
          <pre aria-hidden style={PRE}>
            {glitchGrid.map((row,y)=>(
              <span key={y} style={{display:"block"}}>
                {row.map((c,x)=>(
                  <span key={x} style={{color:c.color}}>{c.char}</span>
                ))}
              </span>
            ))}
          </pre>
        ):(
          <pre aria-hidden style={{...PRE,color:"#E01B22"}}>
            {cells.map((row,y)=>(
              <span key={y} style={{display:"block"}}>
                {row.map(c=>c.char).join("")}
              </span>
            ))}
          </pre>
        )}
      </motion.div>
    </div>
  );
}
