import { useState } from "react";
import { lsGet, lsSet } from "../utils/storage";
import { generateId } from "../utils/format";
import { INIT_BILLS } from "../data/bills";
import { LS_KEYS } from "../constants";

export function useBills() {
  const [bills, setBills] = useState(() =>
    lsGet(LS_KEYS.BILLS, INIT_BILLS)
  );

  const save = (list) => {
    setBills(list);
    lsSet(LS_KEYS.BILLS, list);
  };

  const addBill = (data) => {
    save([{ ...data, id: generateId("INV") }, ...bills]);
  };

  const updateBill = (id, data) => {
    save(bills.map((b) => (b.id === id ? { ...b, ...data } : b)));
  };

  const deleteBill = (id) => {
    save(bills.filter((b) => b.id !== id));
  };

  return { bills, addBill, updateBill, deleteBill };
}
