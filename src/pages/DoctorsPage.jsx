import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import FilterSelect from "../components/common/FilterSelect";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import Modal from "../components/ui/Modal";
import EmptyState from "../components/ui/EmptyState";
import { DOCTORS } from "../data/doctors";
import { getAvatarColor, getInitials } from "../utils/avatar";

const SPECIALTIES = [...new Set(DOCTORS.map((d) => d.spec))];

function Stars({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.round(rating) ? "sf" : "se"}>★</span>
      ))}
    </div>
  );
}

export default function DoctorsPage({ patients }) {
  const [q, setQ] = useState("");
  const [filterSpec, setFilterSpec] = useState("");
  const [filterAvail, setFilterAvail] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = DOCTORS.filter((d) => {
    const matchQ = d.name.toLowerCase().includes(q.toLowerCase()) ||
      d.spec.toLowerCase().includes(q.toLowerCase()) ||
      d.dept.toLowerCase().includes(q.toLowerCase());
    const matchS = !filterSpec || d.spec === filterSpec;
    const matchA = !filterAvail || (filterAvail === "Available" ? d.available : !d.available);
    return matchQ && matchS && matchA;
  });

  const patientCount = (id) => patients.filter((p) => p.doctorId === id).length;

  return (
    <div>
      <PageHeader
        title="Doctors"
        subtitle={`${DOCTORS.length} doctors · ${DOCTORS.filter((d) => d.available).length} available`}
      />

      <div className="tb">
        <SearchBar value={q} onChange={setQ} placeholder="Search doctors…" />
        <FilterSelect value={filterSpec} onChange={setFilterSpec} options={SPECIALTIES} placeholder="All Specialties" />
        <FilterSelect value={filterAvail} onChange={setFilterAvail} options={["Available", "Unavailable"]} placeholder="All Status" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="doctors" title="No doctors found" description="Try adjusting your search or filters" />
      ) : (
        <div className="dg2">
          {filtered.map((d) => (
            <div className="dc" key={d.id}>
              <div className="dc-top">
                <div className="dav" style={{ background: getAvatarColor(d.name) }}>
                  {getInitials(d.name)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="dn">{d.name}</div>
                  <div className="ds">{d.spec}</div>
                  <div className="da">
                    <span className={`dd ${d.available ? "on" : "off"}`} />
                    <span style={{ color: d.available ? "var(--g)" : "var(--s400)", fontSize: 11.5 }}>
                      {d.available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>
                <Stars rating={d.rating} />
              </div>

              <div className="dmg">
                {[
                  ["Experience", `${d.exp} yrs`],
                  ["Department", d.dept],
                  ["Patients", patientCount(d.id)],
                  ["Rating", d.rating],
                ].map(([l, v]) => (
                  <div className="dmi" key={l}>
                    <div className="dml">{l}</div>
                    <div className="dmv">{v}</div>
                  </div>
                ))}
              </div>

              <div className="dc-ft">
                <div style={{ fontSize: 11.5, color: "var(--s400)" }}>
                  <Icon name="phone" size={11} /> {d.phone}
                </div>
                <button className="btn btn-o btn-xs" onClick={() => setSelected(d)}>
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Doctor detail modal */}
      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title="Doctor Profile" size="md-md">
          <div className="mb" style={{ paddingBottom: 4 }}>
            <div className="prh" style={{ marginBottom: 14 }}>
              <div className="prav" style={{ background: getAvatarColor(selected.name) }}>
                {getInitials(selected.name)}
              </div>
              <div>
                <div className="prn">{selected.name}</div>
                <div className="prid">{selected.id} · {selected.dept}</div>
                <div className="prtags">
                  <span className="prtag">{selected.spec}</span>
                  <span className="prtag">{selected.available ? "✓ Available" : "Unavailable"}</span>
                </div>
              </div>
            </div>

            <div className="dg3">
              {[
                ["Experience", `${selected.exp} years`],
                ["Rating", `${selected.rating} / 5`],
                ["Schedule", selected.schedule],
                ["Phone", selected.phone],
                ["Current Patients", patientCount(selected.id)],
                ["Department", selected.dept],
              ].map(([l, v]) => (
                <div className="di" key={l}>
                  <div className="dl">{l}</div>
                  <div className="dv">{v}</div>
                </div>
              ))}
            </div>

            {/* Assigned patients */}
            {patients.filter((p) => p.doctorId === selected.id).length > 0 && (
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--s500)", marginBottom: 8 }}>
                  ASSIGNED PATIENTS
                </div>
                {patients
                  .filter((p) => p.doctorId === selected.id)
                  .map((p) => (
                    <div key={p.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--s100)" }}>
                      <span style={{ fontSize: 13.5, color: "var(--s800)" }}>{p.name}</span>
                      <Badge status={p.status} />
                    </div>
                  ))}
              </div>
            )}
          </div>
          <div className="mf">
            <button className="btn btn-o btn-sm" onClick={() => setSelected(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
