import z from "zod";

export const zSkupinySkoleni = z.enum(["C+E", "D+E"]);

export const zZadatelPro = z.object({
  prijmeni: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .meta({ label: "Příjmení" }),
  jmeno: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .meta({ label: "Jméno" }),
  narozeni: z.iso
    .date({ message: "Povinné pole" })
    .meta({ label: "Datum narození", order: 4 }),
  ulice: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .meta({ label: "Ulice" }),
  obec1: z.string().min(2, "Zadejte minimálně 2 znaky").meta({ label: "Obec" }),
  obec2: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .or(z.literal(""))
    .optional()
    .meta({ label: "Obec 2" }),
  ec: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .or(z.literal(""))
    .optional()
    .meta({ label: "Evidenční číslo" }),
  skupiny: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .meta({ label: "Skupiny" }),
  rp: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .meta({ label: "Řidičský průkaz č." }),
  povereny_ou: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .or(z.literal(""))
    .optional()
    .meta({ label: "Pověřený OU" }),
  id_skoleni: z.number().optional().meta({ label: "ID školení" }),
  tridnice: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .or(z.literal(""))
    .optional()
    .meta({ label: "Třídnice" }),
  telefon: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .meta({ label: "Telefon" }),
  email: z
    .string()
    .min(2, "Zadejte minimálně 2 znaky")
    .meta({ label: "Email" }),
  skupinyskoleni: zSkupinySkoleni.optional().meta({ label: "Skupiny školení" }),
});

export type IZadatelPro = z.infer<typeof zZadatelPro>;
