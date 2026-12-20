import { getCollection } from "astro:content";

export const MGMT = "/what-we-do/management-business-development/";
export const ENG = "/what-we-do/software-engineering/";
export const CREDENTIALS = "/credentials/";
export const DIALOGUE = "/start-a-dialogue/";
export const dialogue = (interest?: string) =>
  `${DIALOGUE}${interest ? `?interest=${interest}` : ""}`;

const byOrder = (
  a: { data: { order: number } },
  b: { data: { order: number } },
) => a.data.order - b.data.order;
export const cases = async (line?: string) =>
  (await getCollection("cases", (c) => !line || c.data.line === line)).sort(
    byOrder,
  );
export const mandates = async () =>
  (await getCollection("mandates")).sort(byOrder);
export const products = async () =>
  (await getCollection("products")).sort(byOrder);
export const people = async () => (await getCollection("people")).sort(byOrder);
