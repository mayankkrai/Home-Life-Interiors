import { useState } from "react";

const rooms = [
  {
    id: "lounge", name: "Living room",
    paletteName: "Walnut & olive",
    palette: ["#704933", "#e4ceb1", "#7a784e"],
    description: "Walnut TV wall, cream limestone and olive seating",
    icon: "M5 12V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5M5 15h14v-3a2 2 0 1 1 4 0v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-5a2 2 0 1 1 4 0v3Zm0 4v2m14-2v2"
  },
  {
    id: "sleep", name: "Bedroom",
    paletteName: "Blue-grey & oak",
    palette: ["#64747a", "#c69e75", "#f1e7d4"],
    description: "Blue-grey wall panels, oak wardrobes and an ivory headboard",
    icon: "M3 12V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M2 18v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4H2Zm1 0v2m18-2v2M6 12V9h5v3m2 0V9h5v3"
  },
  {
    id: "cook", name: "Kitchen",
    paletteName: "Teal & brass",
    palette: ["#1e5658", "#b58f54", "#efe9da"],
    description: "Deep teal cabinets, warm oak shelving and pale quartz counters",
    icon: "M2 11h20v9H2zM12 11v9M6 14h2m8 0h2M4 11V5a2 2 0 1 1 4 0v1m6 2h6v3h-6zM13 5h8"
  }
];

function Reveal({ room }) {
  const [split, setSplit] = useState(50);
  const [touched, setTouched] = useState(false);
  const base = "/assets/transformations/" + room.id;
  return (
    <div className="reveal-frame">
      <div className="reveal-panel" style={{ "--split": split + "%" }}>
        <img src={base + "-before.webp"} alt={"Unfinished " + room.name.toLowerCase()} width="1254" height="1254" draggable="false" fetchPriority="high" />
        <img className="reveal-finished" src={base + "-after.webp"} alt={room.description} width="1254" height="1254" draggable="false" fetchPriority="high" />
        {split >= 26 && <span className="room-flag final">Final</span>}
        {split <= 74 && <span className="room-flag initial">Initial</span>}
        <span className="split-line" aria-hidden="true" />
        <span className="split-handle" aria-hidden="true">
          <svg viewBox="0 0 26 16" width="24" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 8h22M8 2 2 8l6 6m10-12 6 6-6 6" />
          </svg>
        </span>
        {!touched && <span className="reveal-hint">Drag right to reveal the finished room</span>}
        <input type="range" min="0" max="100" step="1" value={split}
          aria-label={room.name + " before and after"} aria-valuetext={split + "% renovated view"}
          aria-describedby="compare-instructions"
          onChange={e => { setTouched(true); setSplit(Number(e.target.value)); }} />
      </div>
    </div>
  );
}

export default function RoomComparison() {
  const [room,setRoom] = useState(rooms[0]);
  return (
    <div className="room-comparison">
      <div className="compare-picker" role="group" aria-label="Compare room transformations">
        {rooms.map(item => (
          <button key={item.id} aria-pressed={room.id === item.id} onClick={() => setRoom(item)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={item.icon} />
            </svg>
            {item.name}
          </button>
        ))}
      </div>
      <Reveal key={room.id} room={room} />
      <p id="compare-instructions">
        <span className="room-palette" aria-hidden="true">
          {room.palette.map(color => <span key={color} style={{ backgroundColor: color }} />)}
        </span>
        {room.paletteName}
        <span className="reveal-help">Slide right for the finished room and left for the unfinished room.</span>
      </p>
    </div>
  );
}
