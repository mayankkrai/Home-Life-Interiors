// Top views show the outer edges used for slab measurements.
const plans = {
  L: { path: "M20 19H140V42H44V100H20Z", labels: [[80,13,"A"],[10,69,"B"]] },
  U: { path: "M20 19H140V100H116V42H44V100H20Z", labels: [[80,13,"A"],[10,69,"B"],[150,69,"C"]] },
  parallel: { path: "M20 19H140V42H20Z M20 72H140V95H20Z", labels: [[80,13,"A"],[80,109,"B"]] },
  island: { path: "M20 19H140V42H20Z M44 65H116V96H44Z", labels: [[80,13,"A"],[80,59,"B"]] },
};

export default function KitchenPlan({ shape, name }) {
  const {path,labels} = plans[shape];
  return (
    <svg viewBox="0 0 160 114" role="img" aria-label={name + " counter plan"}>
      <path d={path} fill="#bbccc0" stroke="#647f72" strokeWidth="1.2" />
      <path d="M24 23H136" stroke="#faf9f3" strokeWidth="1.6" />
      <g fill="#fffef9" stroke="#526f60">
        <rect x="51" y="25" width="21" height="13" rx="2" />
        <path d="M61 22v8" strokeWidth="2" />
        <rect x="91" y="24" width="22" height="15" rx="1" fill="#3c554a" />
      </g>
      {[96,107].map(x => [28,35].map(y => <circle key={x+y} cx={x} cy={y} r="2.3" fill="none" stroke="#fffdf5" />))}
      {shape === "island" && <g fill="#fffdf5" stroke="#647f72"><circle cx="59" cy="103" r="6"/><circle cx="80" cy="103" r="6"/><circle cx="101" cy="103" r="6"/></g>}
      {labels.map(([x,y,text]) => <text key={text} x={x} y={y} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#264939">{text}</text>)}
    </svg>
  );
}
