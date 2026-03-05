import { SERVICES, GARMENTS, STAGES, DCBOS, LOCS } from "./constants";

const uid = () => Math.random().toString(36).substr(2, 9);
const toDay = (d) => d.toISOString().slice(0, 10);

const FN = ["Sarah", "Mike", "Priya", "Tom", "Olivia", "Carlos", "Nadia", "Liam", "Zoe", "Amir"];
const LN = ["Chen", "O'Brien", "Sharma", "Wright", "Foster", "Reyes", "Abbas", "Murphy", "Singh", "Park"];

export const CUSTS = DCBOS.flatMap((d, di) =>
  Array.from({ length: 8 }, (_, i) => ({
    id: uid(),
    did: d.id,
    fn: FN[i % 10],
    ln: LN[(i + di) % 10],
    phone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    spent: 0,
    orders: 0,
    pts: Math.floor(Math.random() * 400),
    sms: true,
  }))
);

function genOrders() {
  const o = [];
  const now = new Date();
  const s = new Date(now);
  s.setDate(s.getDate() - 60);

  for (let d = new Date(s); d <= now; d.setDate(d.getDate() + 1)) {
    const ds = toDay(d);
    const we = d.getDay() === 0 || d.getDay() === 6;

    LOCS.forEach((loc) => {
      const cc = CUSTS.filter((c) => c.did === loc.did);
      const n = we
        ? Math.floor(Math.random() * 10) + 6
        : Math.floor(Math.random() * 16) + 10;

      for (let i = 0; i < Math.min(n, 30); i++) {
        const cu = cc[Math.floor(Math.random() * cc.length)];
        const items = Array.from(
          { length: Math.floor(Math.random() * 4) + 1 },
          () => ({
            svc: SERVICES[Math.floor(Math.random() * SERVICES.length)],
            gar: GARMENTS[Math.floor(Math.random() * GARMENTS.length)],
          })
        );
        const tot = items.reduce((s, x) => s + x.svc.price, 0);
        const cr = new Date(d);
        cr.setHours(8 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 60));
        const da = Math.floor((now - cr) / 864e5);
        let si = da > 7 ? 6
          : da > 5 ? (Math.random() > 0.3 ? 6 : 5)
          : da > 3 ? Math.floor(Math.random() * 3) + 3
          : da > 1 ? Math.floor(Math.random() * 4) + 1
          : Math.floor(Math.random() * 3);

        o.push({
          id: uid(),
          num: `${loc.id}-${ds.replace(/-/g, "")}-${String(i + 1).padStart(3, "0")}`,
          cust: cu,
          lid: loc.id,
          did: loc.did,
          items,
          tot,
          stage: STAGES[Math.min(si, 6)].id,
          at: cr.toISOString(),
          paid: si >= 5 || Math.random() > 0.3,
          notes: Math.random() > 0.92 ? "Handle with care" : "",
        });
      }
    });
  }

  CUSTS.forEach((c) => {
    const co = o.filter((x) => x.cust.id === c.id);
    c.spent = co.reduce((s, x) => s + x.tot, 0);
    c.orders = co.length;
  });

  return o;
}

export const INIT_ORDERS = genOrders();
export const todayStr = toDay(new Date());
export { uid, toDay };
