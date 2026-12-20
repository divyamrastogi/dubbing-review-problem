import React from "react";

// ---- Review service. Treat it as a library known only from these types: do not edit. ----
/**
 * @typedef {"pending" | "approved" | "rejected"} Status
 * @typedef {{ id: string, startMs: number, endMs: number, source: string, target: string, status: Status }} Segment
 * @typedef {{ status?: Status, target?: string }} Patch
 *
 * saveSegment(id, patch) -> Promise<Segment>   resolves with the saved segment as the server now has it.
 *   - Rejects with an Error if the save fails (network, or an empty target).
 *   - Slow: 300 ms or more. Responses can arrive in a different order from the calls.
 *   - Editing the target of an approved segment sends it back to "pending".
 */
const INITIAL_SEGMENTS = [
  { id: "s1", startMs: 0, endMs: 2400, source: "Welcome back to the channel.", target: "Bienvenidos de nuevo al canal.", status: "pending" },
  { id: "s2", startMs: 2600, endMs: 5200, source: "Today we are testing a new microphone.", target: "Hoy probamos un micrófono nuevo.", status: "approved" },
  { id: "s3", startMs: 5400, endMs: 7000, source: "It costs less than you think.", target: "Cuesta menos de lo que crees, y además es muy fácil de usar en casa.", status: "pending" },
  { id: "s4", startMs: 7200, endMs: 10000, source: "Let's start with the sound check.", target: "Empecemos con la prueba de sonido.", status: "rejected" },
  { id: "s5", startMs: 10200, endMs: 12000, source: "Can you hear the difference?", target: "¿Notas la diferencia?", status: "pending" },
  { id: "s6", startMs: 12200, endMs: 15000, source: "Thanks for watching, see you next time.", target: "Gracias por ver el vídeo, ¡hasta la próxima!", status: "pending" },
];

// ---- Fake server (behaves as the types say) ----
const net = { fail: false }; // the checkbox below turns saves into failures
const db = new Map(INITIAL_SEGMENTS.map((s) => [s.id, s]));
function saveSegment(id, patch) {
  const seg = db.get(id);
  const emptyTarget = patch.target !== undefined && patch.target.trim() === "";
  const fails = !seg || net.fail || emptyTarget;
  let saved = null;
  if (!fails) {
    saved = { ...seg, ...patch };
    if (patch.target !== undefined && patch.status === undefined && seg.status === "approved") saved.status = "pending";
    db.set(id, saved);
  }
  const ms = 300 + (patch.target ? patch.target.length * 20 : 0); // long edits come back later
  return new Promise((resolve, reject) =>
    setTimeout(
      () => (fails ? reject(new Error(emptyTarget ? "Translation cannot be empty" : "Network error")) : resolve({ ...saved })),
      ms
    )
  );
}

// ---- Your component: a dubbing review screen. Rows cannot be reviewed yet. ----
function App() {
  const [segments] = React.useState(INITIAL_SEGMENTS);

  return (
    <div style={{ font: "14px sans-serif", padding: 16, maxWidth: 760 }}>
      <label>
        <input type="checkbox" onChange={(e) => { net.fail = e.target.checked; }} /> Debug: every save fails
      </label>
      <table style={{ borderCollapse: "collapse", marginTop: 12, width: "100%" }}>
        <tbody>
          {segments.map((s) => (
            <tr key={s.id} data-seg={s.id} style={{ borderTop: "1px solid #ccc", verticalAlign: "top" }}>
              <td style={{ padding: 6 }}>{(s.startMs / 1000).toFixed(1)}s</td>
              <td style={{ padding: 6 }}>{s.source}</td>
              <td style={{ padding: 6 }}>{s.target}</td>
              <td style={{ padding: 6 }} data-status>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
