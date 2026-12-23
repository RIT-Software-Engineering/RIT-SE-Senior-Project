import { createContext } from "react";

export const PeerLabels = createContext({});

export function peerField(category, header, id) {
  return category + ":" + encodeURIComponent(JSON.stringify([header, id]));
}

export function parsePeerEvalField(name) {
  const [category, pair] = name.split(":");
  if (!pair) return [];
  return [category, ...JSON.parse(decodeURIComponent(pair))];
}

export function peerRoster(rows) {
  if (!Array.isArray(rows) || rows.some((row) => !row.system_id)) {
    throw new Error("Missing peer evaluation IDs");
  }
  return Object.fromEntries(
    rows.map(({ system_id, fname, lname }) => [system_id, fname + " " + lname]),
  );
}

export function peerLabel(names, id) {
  const label = names?.[id];
  if (typeof label !== "string") return id;
  return Object.values(names).filter((name) => name === label).length > 1
    ? label + " (" + id + ")"
    : label;
}

export function identifyPeers(form, names) {
  const ids = Object.keys(form.Students);
  if (ids.some((id) => !Object.hasOwn(names, id))) {
    throw new Error("Unknown peer evaluation ID");
  }
  return {
    ...form,
    StudentKey: "system_id",
    StudentNames: Object.fromEntries(ids.map((id) => [id, names[id]])),
  };
}

export function peerEntry(form, id) {
  if (
    form?.StudentKey !== "system_id" ||
    !Object.hasOwn(form.Students ?? {}, id)
  ) {
    return undefined;
  }
  return form.Students[id];
}

export function summaryForm(form, id, name) {
  const entry = peerEntry(form, id);
  if (!entry) throw new Error("Missing student review");
  return { Submitter: form.Submitter, Students: { [name]: entry } };
}
