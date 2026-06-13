import { useMemo } from "react";
import StatCard from "../components/common/StatCard";
import Card from "../components/common/Card";
import Badge from "../components/ui/Badge";
import Avatar from "../components/ui/Avatar";
import { DOCTORS } from "../data/doctors";
import { ACTIVITIES } from "../data/activities";
import { formatDate } from "../utils/format";
import { TOTAL_BEDS } from "../constants";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const VISIT_DATA = [38, 52, 61, 45, 70, 83, 76, 91, 68, 84, 72, 95];
const BAR_COLOR = "#0284C7";

export default function DashboardPage({ patients, appointments }) {
  const today = new Date().toISOString().split("T")[0];

  const stats = useMemo(() => {
    const admitted = patients.filter((p) => p.status !== "Discharged").length;
    const todayApts = appointments.filter((a) => a.date === today).length;
    const critical = patients.filter((p) => p.status === "Critical").length;
    const occupied = Math.min(admitted, TOTAL_BEDS);
    return { admitted, todayApts, critical, occupied };
  }, [patients, appointments, today]);

  const recentPatients = patients.slice(0, 5);
  const todayApts = appointments.filter((a) => a.date === today).slice(0, 4);
  const maxVisit = Math.max(...VISIT_DATA);

  return (
    <div>
      {/* Stat grid */}
      <div className="sg">
        <StatCard label="Total Patients" value={patients.length} icon="patients" color="bl" trend="+12%" trendDir="up" />
        <StatCard label="Today's Appointments" value={stats.todayApts} icon="appointments" color="tl" trend="+3" trendDir="up" />
        <StatCard label="Active Doctors" value={DOCTORS.filter((d) => d.available).length} icon="doctors" color="gr" trend="6 on duty" />
        <StatCard label="Critical Cases" value={stats.critical} icon="alert" color="pr" trend={stats.critical > 2 ? "High" : "Normal"} trendDir={stats.critical > 2 ? "dn" : "up"} />
      </div>

      {/* Row 1 */}
      <div className="dg" style={{ marginBottom: 14 }}>
        {/* Visit chart */}
        <Card title="Patient Visits (2025)" subtitle="Monthly overview">
          <div className="bch">
            {VISIT_DATA.map((v, i) => (
              <div className="bg" key={i}>
                <div
                  className="bb"
                  style={{
                    height: `${(v / maxVisit) * 82}px`,
                    background: i === new Date().getMonth() ? BAR_COLOR : "#E0F2FE",
                  }}
                  title={`${MONTHS[i]}: ${v}`}
                />
                <span className="bl">{MONTHS[i].slice(0, 1)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Bed occupancy */}
        <Card title="Bed Occupancy" subtitle={`${stats.occupied} / ${TOTAL_BEDS} beds`}>
          <div className="bed-g">
            {Array.from({ length: TOTAL_BEDS }).map((_, i) => {
              const p = patients[i];
              return (
                <div
                  key={i}
                  className={`bd${!p ? "" : p.status === "Critical" ? " cr" : " oc"}`}
                  title={p ? `${p.name} — ${p.status}` : "Available"}
                />
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 10, fontSize: 11, color: "var(--s400)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: "var(--b)" }} /> Occupied
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: "var(--r)" }} /> Critical
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: "var(--b100)" }} /> Free
            </span>
          </div>
        </Card>
      </div>

      {/* Row 2 */}
      <div className="dgb">
        {/* Recent patients */}
        <Card title="Recent Patients" action={
          <span style={{ fontSize: 12, color: "var(--b)", cursor: "pointer" }}>View all</span>
        }>
          <div className="tw" style={{ borderRadius: 8, boxShadow: "none", border: "none" }}>
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Condition</th>
                  <th>Admitted</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentPatients.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="tn">
                        <Avatar name={p.name} size={30} />
                        <div>
                          <div className="tm">{p.name}</div>
                          <div className="tsb">{p.id} · {p.age}y</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: 12.5, color: "var(--s500)" }}>{p.disease}</td>
                    <td style={{ fontSize: 12.5, color: "var(--s400)" }}>{formatDate(p.admitted)}</td>
                    <td><Badge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Today appointments + activity */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Card title="Today's Appointments" subtitle={today}>
            {todayApts.length === 0 ? (
              <p style={{ fontSize: 13, color: "var(--s400)", textAlign: "center", padding: "16px 0" }}>
                No appointments today
              </p>
            ) : (
              <div className="al2">
                {todayApts.map((a) => (
                  <div className="ac" key={a.id}>
                    <div className="atb">
                      <span className="at">{a.time}</span>
                      <span className="ads">{a.type}</span>
                    </div>
                    <div className="ai">
                      <div className="ap">{a.patientName}</div>
                      <div className="adoc">{a.doctorName}</div>
                    </div>
                    <Badge status={a.status} />
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card title="Recent Activity">
            <div className="activ">
              {ACTIVITIES.map((a, i) => (
                <div className="ai2" key={i}>
                  <div className="adot" style={{ background: a.color }} />
                  <div>
                    <div className="atxt">{a.text}</div>
                    <div className="atm">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
