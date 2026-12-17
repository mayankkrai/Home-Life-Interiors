// Sample pricing only. Replace with approved rates before launch.
// Room allowances use floor area. Kitchen allowances cover cabinets + worktop
// and are based on the net horizontal slab area, never the kitchen floor.
export const rates = {
  living: [800, 1100],
  bed: [900, 1250],
  kitchen: [4200, 6000],
};
export const finishes = ["Basic", "Premium", "Luxury"];
const multipliers = [1, 1.3, 1.7];
export const rooms = { living: "Living room", bed: "Bedroom", kitchen: "Kitchen" };
export const layouts = {
  L: { name: "L-shaped", labels: ["A · Back run", "B · Left run", "Slab depth"], example: [10, 8, 2] },
  U: { name: "U-shaped", labels: ["A · Back run", "B · Left run", "C · Right run", "Slab depth"], example: [10, 8, 7, 2] },
  parallel: { name: "Parallel", labels: ["A · First run", "B · Opposite run", "Slab depth"], example: [10, 9, 2] },
  island: { name: "Centre island", labels: ["A · Wall run", "Wall slab depth", "B · Island length", "Island width"], example: [10, 2, 6, 3] },
};
export const money = n => "₹" + n.toLocaleString("en-IN");
export const range = cost => cost.map(money).join(" – ");
export const areaText = n => Number(n.toFixed(2)) + " sq ft";
export const roomType = id => id.startsWith("bed") ? "bed" : id;
export const roomName = id => id.startsWith("bed") ? "Bedroom " + id.slice(3) : rooms[id];
export function specFor(id, shape) {
  if (id === "kitchen") return layouts[shape];
  return { labels: ["Length", "Width"], example: id === "living" ? [18, 12] : [12, 10] };
}
export function measure(id, shape, values, finish) {
  const spec = specFor(id, shape);
  const nums = spec.labels.map((_, i) => Number(values[i]));
  const missing = spec.labels.some((_, i) => !String(values[i] ?? "").trim());
  if (nums.some((n, i) => String(values[i] ?? "").trim() &&
    (!Number.isFinite(n) || n < 0.1 || n > 100 || !/^(?:\d+|\d*\.\d{1,2})$/.test(String(values[i]))))) {
    return { error: "Enter 0.1 to 100 feet, with up to two decimal places." };
  }
  if (missing) return { error: "Fill in each measurement to see this estimate.", missing: true };
  const [a,b,c,d] = nums;
  let area = a * b;
  if (id === "kitchen") {
    if (shape === "L") {
      if (Math.min(a,b) <= c) return { error: "Both runs must be longer than the slab depth." };
      area = (a + b - c) * c;
    } else if (shape === "U") {
      if (a <= 2*d || Math.min(b,c) <= d) return { error: "The back run must exceed twice the depth. Each side must exceed the depth." };
      area = (a + b + c - 2*d) * d;
    } else if (shape === "parallel") {
      area = (a + b) * c;
    } else {
      area = a * b + c * d;
    }
  }
  const cost = rates[roomType(id)].map(rate => Math.round(area * rate * multipliers[finish]));
  return { area, cost, detail: spec.labels.map((label,i) => label + " " + nums[i] + " ft").join(", ") };
}
