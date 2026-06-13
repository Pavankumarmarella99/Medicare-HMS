import { useState } from "react";
import { lsGet, lsSet } from "../utils/storage";
import { generateId } from "../utils/format";
import { INIT_MEDICATIONS } from "../data/medications";
import { LS_KEYS } from "../constants";

export function useMedications() {
  const [medications, setMedications] = useState(() =>
    lsGet(LS_KEYS.MEDICATIONS, INIT_MEDICATIONS)
  );

  const save = (list) => {
    setMedications(list);
    lsSet(LS_KEYS.MEDICATIONS, list);
  };

  const addMedication = (data) => {
    save([{ ...data, id: generateId("M") }, ...medications]);
  };

  const updateMedication = (id, data) => {
    save(medications.map((m) => (m.id === id ? { ...m, ...data } : m)));
  };

  const deleteMedication = (id) => {
    save(medications.filter((m) => m.id !== id));
  };

  return { medications, addMedication, updateMedication, deleteMedication };
}
