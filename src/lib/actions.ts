"use server";

import { serializeJSON } from "@/lib/lib";
import { ObecOrpPsc } from "@/models/ObecOrpPscModel";
import { IObecOrpPsc } from "@/types/ObecOrpPscType";
import { IZadatelPro, zZadatelPro } from "@/types/ZadatelProType";
import dayjs from "dayjs";
import { RowDataPacket } from "mysql2";
import dbConnect from "./dbConnect";
import { SendMail } from "./mail";
import { db } from "./mysql";

export const AutocompleteObec = async (nazev: string) => {
  if (nazev.length <= 1) return [];
  await dbConnect();
  const obce = serializeJSON(
    (await ObecOrpPsc.find({
      obecnazev: { $regex: nazev, $options: "i" },
    }).limit(10)) as unknown as IObecOrpPsc[],
  );
  return obce;
};

export async function handleZadatelSubmit(data: any) {
  console.log("Data zpracovaná přímo na serveru:", data);
}

export async function PrihlaskaSkoleniCreate(input: IZadatelPro) {
  const parsed = zZadatelPro.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Zkontrolujte zadané údaje." } as const;
  }

  const data = parsed.data;
  try {
    await db.execute(
      "INSERT INTO wp_ah_skoleni_pol (prijmeni, jmeno, narozeni, ulice, obec1, rp, telefon, email, id_skoleni, skupiny, povereny_ou) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        data.prijmeni,
        data.jmeno,
        data.narozeni,
        data.ulice,
        data.obec1,
        data.rp ?? "",
        data.telefon,
        data.email,
        data.id_skoleni ?? null,
        data.skupinyskoleni ?? [],
        data.povereny_ou ?? "",
      ],
    );
    const [res] = await db.execute<RowDataPacket[]>(
      "SELECT datum,misto FROM `wp_ah_skoleni` WHERE `id` = ?",
      [String(data.id_skoleni)],
    );

    SendMail(
      data.email,
      "",
      "Potvrzení přihlášky na školení řidičů",
      `Dobrý den, <br><br>Vaše přihláška na školení řidičů v termínu ${dayjs(res[0].datum).format("D.M.YYYY")} konané v místě ${res[0].misto},  byla přijata. <br><br>S pozdravem,<br>Autoškola Havala, tel.: 775937147`,
    );
    return { success: true } as const;
  } catch (error) {
    console.error("Uložení přihlášky na školení selhalo.", error);
    return {
      success: false,
      error: "Přihlášku se nepodařilo uložit.",
    } as const;
  }
}
