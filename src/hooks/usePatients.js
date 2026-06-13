import { useState } from "react";
import { lsGet, lsSet } from "../utils/storage";
import { generateId } from "../utils/format";
import { INIT_PATIENTS } from "../data/patients";
import { LS_KEYS } from "../constants";

export function usePatients() {
  const [patients, setPatients] = useState(() =>
    lsGet(LS_KEYS.PATIENTS, INIT_PATIENTS)
  );

  const save = (list) => {
    setPatients(list);
    lsSet(LS_KEYS.PATIENTS, list);
  };

  const addPatient = (data) => {
    const next = [
      { ...data, id: generateId("P"), admitted: new Date().toISOString().split("T")[0] },
      ...patients,
    ];
    save(next);
  };

  const updatePatient = (id, data) => {
    save(patients.map((p) => (p.id === id ? { ...p, ...data } : p)));
  };

  const deletePatient = (id) => {
    save(patients.filter((p) => p.id !== id));
  };

  return { patients, addPatient, updatePatient, deletePatient };
}
