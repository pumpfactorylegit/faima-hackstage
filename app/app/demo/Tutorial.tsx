"use client";

import {useCallback,useState} from "react";
import t from "./Tutorial.module.css";

const key="faima.demo.controls.v2";

export function useControlHints(){
  const [visible,setVisible]=useState(()=>{
    if(typeof window==="undefined")return false;
    try{return sessionStorage.getItem(key)!=="seen"}catch{return true}
  });
  const hide=useCallback(()=>{
    setVisible(false);
    try{sessionStorage.setItem(key,"seen")}catch{/* Stocarea poate fi dezactivată. */}
  },[]);
  const toggle=()=>visible?hide():setVisible(true);
  return {visible,hide,toggle};
}

export default function Tutorial({last}:{last:boolean}){
  return <div id="demo-hints" className={t.labels} data-guide="1" role="note" aria-label="Comenzile demo-ului">
    <span>Înapoi</span>
    <strong id="demo-next-hint">{last?"Ultimul pas":"Avansează"}</strong>
    <span>De la capăt</span>
  </div>;
}
