import { useState } from "react";
import { lsGet, lsSet } from "../utils/storage";
import { generateId } from "../utils/format";
import { INIT_APPOINTMENTS } from "../data/appointments";
import { LS_KEYS } from "../constants";

export function useAppointments() {
  const [appointments, setAppointments] = useState(() =>
    lsGet(LS_KEYS.APPOINTMENTS, INIT_APPOINTMENTS)
  );

  const save = (list) => {
    setAppointments(list);
    lsSet(LS_KEYS.APPOINTMENTS, list);
  };

  const addAppointment = (data) => {
    save([{ ...data, id: generateId("APT") }, ...appointments]);
  };

  const updateAppointment = (id, data) => {
    save(appointments.map((a) => (a.id === id ? { ...a, ...data } : a)));
  };

  const deleteAppointment = (id) => {
    save(appointments.filter((a) => a.id !== id));
  };

  return { appointments, addAppointment, updateAppointment, deleteAppointment };
}
