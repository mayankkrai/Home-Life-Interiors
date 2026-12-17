import { useRef, useState } from "react";
import FloatingContacts from "./FloatingContacts";
import { projects } from "../siteData";
import { rooms, finishes } from "../pricing";

export const collection = [
  ...projects,
  { title: "Classic Upholstered Bedroom", type: "Bedroom", image: "/assets/interiors/project-living-room.jpg", alt: "Tufted bed with a matching bench beside tall windows" },
  { title: "Sculpted Feature Wall", type: "Living Room", image: "/assets/interiors/hero-living-room.jpg", alt: "Living room with a sculpted wall and a cream sofa" },
];

const looks = {
  living: ["Soft olive", "Indigo textiles", "Terracotta accents", "Light oak shelving", "Warm walnut", "Olive panelling", "Veined marble", "Mocha & brass", "Sculptural lighting"],
  kitchen: ["Natural oak", "Pistachio green", "Graphite grey", "Matte sage", "Walnut & stone", "Midnight blue", "Waterfall marble", "Golden oak", "Coffee & bronze"],
  bed: ["Powder blue", "Soft linen", "Botanical green", "Oak & ivory", "Blush headboard", "Olive wardrobes", "Walnut slats", "Champagne panels", "Dark timber"],
};
export const ideaImage = (room, i) => "/assets/concepts/" + room + "-" + i + ".webp";
export const ideaName = (room, i) => looks[room][i];

function Viewer({ list, ideas = false, onChoose }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const current = list[index];
  const move = n => setIndex(i => (i + n + list.length) % list.length);
  const choose = item => onChoose ?
    <button className="room-quote" onClick={() => { dialog.current.close(); onChoose(item.room, item.design); }}>Estimate this room ↗</button> :
    <a className="room-quote" href={"/?room=" + item.room + "&design=" + item.design + "#estimate"}>Estimate this room ↗</a>;
  return (
    <div className={ideas ? "photos concepts" : "photos portfolio"}>
      {list.map((item, i) => (
        <article key={item.image}>
          <button className="photo-button" onClick={() => { setIndex(i); dialog.current.showModal(); }}>
            <span className="image-crop"><img src={item.image} alt={item.alt} loading="lazy" decoding="async" /><span aria-hidden="true">＋</span></span>
            <small>{[item.type,item.location].filter(Boolean).join("   /   ")}</small>
            <span className="photo-title">{item.title}</span>
          </button>
          {ideas && choose(item)}
        </article>
      ))}
      <dialog ref={dialog} aria-label="Room viewer" onKeyDown={e => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}>
        <button className="dismiss" onClick={() => dialog.current.close()} aria-label="Close viewer">×</button>
        <img src={current.image} alt={current.alt} loading="lazy" />
        <div className="viewer-foot">
          <button aria-label="Previous project" onClick={() => move(-1)}>←</button>
          <div aria-live="polite">{current.title}<small>{ideas ? "AI design idea" : current.type} · {index + 1} / {list.length}</small>{ideas && choose(current)}</div>
          <button aria-label="Next project" onClick={() => move(1)}>→</button>
        </div>
        <FloatingContacts />
      </dialog>
    </div>
  );
}

export default function Gallery() {
  return <Viewer list={collection} />;
}

export function Ideas({ onChoose }) {
  const [room, setRoom] = useState("living");
  const [tier, setTier] = useState(0);
  const list = [0,1,2].map(i => {
    const design = tier * 3 + i;
    const title = looks[room][design];
    return { room, design, title, type: finishes[tier] + " · " + rooms[room], image: ideaImage(room, design), alt: title + " " + rooms[room].toLowerCase() + " concept" };
  });
  return (
    <section className="section ideas" id="ideas" aria-labelledby="ideas-title">
      <div className="container">
        <p className="kicker">Design library &nbsp; / &nbsp; 27 ideas</p>
        <h2 id="ideas-title">Find your room style</h2>
        <p className="caption">Explore AI-generated design ideas, then estimate a room using your measurements.</p>
        <div className="filters">
          <div role="group" aria-label="Room type">
            {Object.entries(rooms).map(([id, label]) => <button key={id} aria-pressed={room === id} onClick={() => setRoom(id)}>{label}</button>)}
          </div>
          <div role="group" aria-label="Finish level">
            {finishes.map((label,i) => <button key={i} aria-pressed={tier === i} onClick={() => setTier(i)}>{label}</button>)}
          </div>
        </div>
        <Viewer key={room + tier} list={list} ideas onChoose={onChoose} />
      </div>
    </section>
  );
}
