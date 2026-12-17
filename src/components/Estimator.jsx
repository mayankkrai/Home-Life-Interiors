import { useEffect, useState } from "react";
import { siteConfig } from "../siteData";
import { ideaImage, ideaName } from "./Gallery";
import KitchenPlan from "./KitchenPlan";
import { rooms, layouts, finishes, measure, specFor, roomName, roomType, areaText, range } from "../pricing";

const options = { full: "Full home", ...rooms };
const notes = {
  living: "Enter the inside dimensions of the living room. The sample allowance covers the TV unit, wall finishes and lighting.",
  bed: "Measure wall to wall, including the wardrobe area. The sample allowance covers one wardrobe, a headboard wall and bedside units.",
  kitchen: "Measure each slab along its full outside edge. Depth is the distance from the wall to the front edge.",
};
const explanations = {
  L: "Include the corner in both runs. We subtract it once.",
  U: "Measure all three runs end to end. We subtract both corners.",
  parallel: "Enter both facing counters. They share the same depth.",
  island: "Enter the wall counter and the separate centre island. We add both slab areas.",
};

export default function Estimator({ initial = {} }) {
  const [scope, setScope] = useState(initial.room || "full");
  const [bhk, setBhk] = useState(2);
  const [active, setActive] = useState(initial.room === "bed" ? "bed1" : initial.room || "living");
  const [shape, setShape] = useState("L");
  const [fields, setFields] = useState({});
  const [finish, setFinish] = useState(Math.floor((initial.design || 0)/3));
  const [style, setStyle] = useState(initial.design);
  // Carry measurements forward when comparing another gallery style.
  useEffect(() => {
    if (!initial.room) return;
    selectScope(initial.room);
    setStyle(initial.design);
    setFinish(Math.floor((initial.design || 0) / 3));
  }, [initial.revision]);
  const type = roomType(active);
  const ids = scope === "full" ? ["living", "kitchen", ...Array.from({length:bhk}, (_,i) => "bed" + (i+1))] : [active];
  const keyFor = id => id === "kitchen" ? "kitchen-" + shape : id;
  const spec = specFor(active, shape);
  function valuesFor(id) {
    const defaults = id !== "kitchen" ? ["",""] : shape === "island" ? ["","2","",""] : specFor(id,shape).labels.map(t => t === "Slab depth" ? "2" : "");
    return fields[keyFor(id)] || defaults;
  }
  const values = valuesFor(active);
  const save = next => setFields(old => ({ ...old, [keyFor(active)]:next }));
  const lines = ids.map(id => ({
    id, label: id === "kitchen" ? layouts[shape].name + " kitchen" : roomName(id),
    ...measure(id, shape, valuesFor(id), finish),
  }));
  const current = lines.find(row => row.id === active);
  const complete = lines.filter(row => row.cost);
  const ready = complete.length === lines.length;
  const total = [0,1].map(i => complete.reduce((sum,row) => sum + row.cost[i],0));
  const project = scope === "full" ? bhk + " BHK" : rooms[scope];
  const reference = style != null && scope === initial.room ? ideaName(scope,style) : "";
  const message = ready ? [
    "Hello Home Life Interiors, please quote for my " + project + " · " + finishes[finish] + ".",
    reference && "Design idea: " + reference,
    ...lines.map(row => row.label + " — " + row.detail + " (" + areaText(row.area) + ") " + range(row.cost)),
    "Sample budget before tax: " + range(total) + ". Please confirm materials and site measurements.",
  ].filter(Boolean).join("\n") : "";
  function selectScope(id) {
    setScope(id);
    setActive(id === "full" ? "living" : id === "bed" ? "bed1" : id);
  }
  function goToRoom(id) {
    setActive(id);
    document.getElementById("room-inputs")?.scrollIntoView({block:"start"});
  }
  return (
    <section id="estimate" className="section planner" aria-labelledby="plan-title">
      <div className="container">
        <p className="kicker">Interior cost estimator</p>
        <h2 id="plan-title">What will your interiors cost?</h2>
        <p className="caption">Choose your rooms and enter dimensions in feet. Use 10.5 for 10 ft 6 in.</p>
        <div className="plan-grid">
          <div className="questions">
            <fieldset className="choices">
              <legend>01 &nbsp; What would you like to design?</legend>
              {Object.entries(options).map(([id,label]) => <button key={id} aria-pressed={scope === id} onClick={() => selectScope(id)}>{label}</button>)}
              {scope === "full" && <div className="bhk" role="group" aria-label="Apartment size">
                {[1,2,3,4].map(n => <button key={n} aria-pressed={bhk === n} onClick={() => {
                  setBhk(n);
                  if (type === "bed" && Number(active.slice(3)) > n) setActive("bed" + n);
                }}>{n} BHK</button>)}
              </div>}
            </fieldset>
            <fieldset className="choices">
              <legend>02 &nbsp; Pick a finish</legend>
              {finishes.map((label,i) => <button key={i} aria-pressed={finish === i}
                onClick={() => { setFinish(i); setStyle(i === Math.floor(initial.design / 3) ? initial.design : null); }}>{label}</button>)}
              <p className="explain">{["Laminate finishes and standard fittings","Upgraded fittings and acrylic finishes","Veneers, custom detailing and premium fittings"][finish]}</p>
            </fieldset>
            <fieldset id="room-inputs">
              <legend>03 &nbsp; Add your measurements</legend>
              {scope === "full" && <div className="choices room-tabs" role="group" aria-label="Measure each room">
                {lines.map(row => <button key={row.id} aria-pressed={active === row.id} onClick={() => setActive(row.id)}>{row.cost && "✓ "}{roomName(row.id)}</button>)}
              </div>}
              {type === "kitchen" && <>
                <h3>Which layout matches your kitchen?</h3>
                <div className="shape-options">
                  {Object.entries(layouts).map(([id,layout]) => <button key={id} aria-pressed={shape === id} aria-label={layout.name} onClick={() => setShape(id)}>
                    <KitchenPlan shape={id} name={layout.name} />{layout.name}
                  </button>)}
                </div>
              </>}
              <p className="explain">{notes[type]} {type === "kitchen" && explanations[shape]}</p>
              <div className="dimensions">
                {spec.labels.map((label,i) => <label key={keyFor(active) + label}>{label} (ft)
                  <input type="text" inputMode="decimal" maxLength="6" placeholder={"e.g. " + spec.example[i]}
                    value={values[i]} aria-invalid={Boolean(current.error && !current.missing)}
                    onChange={e => save(values.map((v,j) => i === j ? e.target.value : v))} />
                </label>)}
              </div>
              <div className="fill-tools">
                <button onClick={() => save(spec.example.map(String))}>Use example sizes</button>
                <button onClick={() => save(spec.labels.map(() => ""))}>Clear sizes</button>
              </div>
              <p className={current.error && !current.missing ? "warning" : "measure-note"} aria-live="polite">
                {current.error || (type === "kitchen" ? "Net slab area " : "Floor area ") + areaText(current.area) + " · Sample estimate " + range(current.cost)}
              </p>
              {scope === "full" && current.cost && !ready && <button className="btn btn-gold" onClick={() => goToRoom(lines.find(row => !row.cost).id)}>
                Measure {roomName(lines.find(row => !row.cost).id).toLowerCase()} →
              </button>}
            </fieldset>
          </div>
          <aside className="budget">
            <div className="finish-image">
              <img src={ideaImage(type, reference ? style : finish * 3 + 1)} alt={reference || rooms[type] + " design idea"} loading="lazy" />
              <span>AI finish inspiration</span>
            </div>
            <div className="budget-body">
              <p className="kicker">Sample rates · {project} · {finishes[finish]}</p>
              {reference && <p className="reference">Design idea · {reference}</p>}
              <div aria-live="polite">
                <h3>{ready ? "Estimated budget" : complete.length ? "Subtotal so far" : "Your budget"}</h3>
                {complete.length > 0 && <strong>{range(total)}</strong>}
                {!ready && <p>{lines.length - complete.length} {lines.length - complete.length === 1 ? "space needs" : "spaces need"} measurements.</p>}
              </div>
              {lines.map(row => <button className="cost-row" key={row.id} onClick={() => goToRoom(row.id)}>
                <span>{row.label}{row.cost && <small>{areaText(row.area)} {row.id === "kitchen" ? "of slab" : ""}</small>}</span>
                <span>{row.cost ? range(row.cost) : "Add sizes ↗"}</span>
              </button>)}
              <p>Illustrative prices only. Kitchen pricing covers cabinets and worktops. Taxes, appliances, loose furniture and civil work are excluded.</p>
              {ready && <a className="btn btn-gold" href={siteConfig.whatsappUrl.split("?")[0] + "?text=" + encodeURIComponent(message)} target="_blank" rel="noreferrer">Get a quote on WhatsApp ↗</a>}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
