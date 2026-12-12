import AppAppBar from "@/components/AppAppBar";
import Cenik from "@/components/Cenik";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Home from "@/components/Home";
import Kontakt from "@/components/Kontakt";
import Nastenka from "@/components/Nastenka";
import ONas from "@/components/ONas";
import Prihlaska from "@/components/Prihlaska";
import PrihlaskaSkoleni from "@/components/PrihlaskaSkoleni";
import Skupiny from "@/components/Skupiny";
import Vozidla from "@/components/Vozidla";
import { Stack } from "@mui/material";
import { Suspense } from "react";

type TProps = {
  searchParams: Promise<{ img?: string; skupina?: string | string[] }>;
};

export default function Page({ searchParams }: TProps) {
  return (
    <Suspense fallback={null}>
      <Content searchParams={searchParams} />
    </Suspense>
  );
}

// Dynamická část: čte parametry konkrétního požadavku
async function Content({ searchParams }: TProps) {
  const { img, skupina } = await searchParams;
  const vybranaSkupina = Array.isArray(skupina) ? skupina[0] : skupina;

  return <Results skupina={vybranaSkupina} />;
}

async function Results(props: { img?: string; skupina?: string }) {
  return (
    <Stack>
      <AppAppBar />
      <Home />
      <Nastenka />
      <Skupiny />
      <ONas />
      <Cenik />
      <Prihlaska skupina={props.skupina} />
      <Vozidla />
      <PrihlaskaSkoleni />
      <FAQ />
      <Kontakt />
      <Footer />
    </Stack>
  );
}

export async function Page1({ searchParams }: TProps) {
  const img = (await searchParams).img as string;
}
