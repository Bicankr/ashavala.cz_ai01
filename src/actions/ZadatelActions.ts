"use server";
import { logger } from "@/lib/pino";
import { Zadatel } from "@/models/ZadatelModel";
import { IZadatelBase, zZadatelBase } from "@/types/ZadatelType";
import { z } from "zod";
import dbConnect from "../lib/dbConnect";
import { serializeJSON } from "../lib/lib";

export type TActionState<T = unknown> = {
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>; // Chyby pro jednotlivá pole (např. ze Zodu)
  error?: string;
  data?: T;
};
export async function getZadatel<T>(_id: string): Promise<TActionState> {
  try {
    await dbConnect();
    const res = await Zadatel.findOne({ _id });
    return serializeJSON(res);
  } catch (error) {
    const err = error as Error;
    return { success: false, error: err.message };
  }
}
export const submitZadatel = async (
  newDoc: IZadatelBase,
): Promise<TActionState> => {
  const kompatabilita = () => {
    const poleVlastnene = newDoc.skupinyvlastnene ?? [];
    const vlastnene = Object.fromEntries(
      poleVlastnene.map((klic) => [klic, true]),
    );
    newDoc.vlastneneSkupiny = vlastnene;
    const poleZadane = newDoc.skupinyzadane ?? [];
    const zadane = Object.fromEntries(poleZadane.map((klic) => [klic, true]));
    newDoc.zadaneSkupiny = zadane;
    newDoc.skupiny = poleZadane.slice();
  };

  const potvrzeni = () => {
    return 1;
  };

  kompatabilita();
  const parsed = zZadatelBase.safeParse(newDoc);
  newDoc.vlozeno = new Date();

  if (!parsed.success)
    return {
      success: false,
      errors: z.flattenError(parsed.error).fieldErrors,
    };

  try {
    await dbConnect();

    const res = await Zadatel.create(
      newDoc as unknown as Parameters<typeof Zadatel.create>[0],
    );
    const data = serializeJSON(res);
    logger.info(res);
    return {
      success: true,
      data: data,
    };
  } catch (error) {
    const err = error as Error;
    return { success: false, error: err.message };
  }
};
