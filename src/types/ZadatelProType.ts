import z from "zod";

export const zSkupinySkoleni = z.enum(["C+E", "D+E"]);

export const zZadatelPro = z.object({
  prijmeni: z.string().meta({ label: "Příjmení" }),
  jmeno: z.string().meta({ label: "Jméno" }),
  narozeni: z.date().meta({ label: "Datum narození" }),
  ulice: z.string().meta({ label: "Ulice" }),
  obec1: z.string().meta({ label: "Obec" }),
  obec2: z.string().meta({ label: "Obec 2" }),
  ec: z.string().meta({ label: "Evidenční číslo" }),
  skupiny: z.string().meta({ label: "Skupiny" }),
  rp: z.string().meta({ label: "Řidičský průkaz č." }),
  povereny_ou: z.string().meta({ label: "Pověřený OU" }),
  id_skoleni: z.number().meta({ label: "ID školení" }),
  tridnice: z.string().meta({ label: "Tridnice" }),
  telefon: z.string().meta({ label: "Telefon" }),
  email: z.string().meta({ label: "Email" }),
  skupinyskoleni: zSkupinySkoleni.meta({ label: "Skupiny školení" }),
});

export type IZadatelPro = z.infer<typeof zZadatelPro>;
