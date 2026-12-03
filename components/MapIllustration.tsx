"use client";
import { Coffee, MapPin } from "lucide-react";
import { Cafe } from "@/lib/cafes";
export default function MapIllustration({ items, onSelect, selected }: {items:Cafe[];onSelect:(id:string)=>void;selected?:string}) {
 const positions = [{x:28,y:22},{x:15,y:43},{x:53,y:49},{x:39,y:68},{x:77,y:77},{x:76,y:27},{x:58,y:15},{x:87,y:54}];
 return <div className="map-illustration"><div className="map-grid"/><div className="park park-one"/><div className="park park-two"/><div className="water"/><span className="map-label label-anna">ANNA NAGAR</span><span className="map-label label-city">CHENNAI</span><span className="map-label label-adyar">ADYAR</span>{items.map((c,i)=>{const p=positions[i%positions.length];return <button key={c.id} onClick={()=>onSelect(c.id)} className={`map-pin ${selected===c.id?"active":""}`} style={{left:`${p.x}%`,top:`${p.y}%`}}><Coffee size={13}/>{c.name}</button>})}<div className="map-note"><MapPin size={18}/><div><strong>A little look around</strong><span>Illustrative map styling. Live Google Maps integration coming next.</span></div></div></div>;
}
