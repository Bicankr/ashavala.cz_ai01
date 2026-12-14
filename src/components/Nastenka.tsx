import { Box, Container } from "@mui/material";
import { Oswald } from "next/font/google";
import NabidkaPrace from './<Pictogram src="/Skupiny/D.svg" /NabidkaPrace';
import DopravniPsycholog from "./DopravniPsycholog";
import Etesty from "./Etesty";
import ZahajeniKurzuInostranci from "./ZahajeniKurzuInostranci";
import ZahajeniKurzuOstatni from "./ZahajeniKurzuOstatni";
import ZahajeniKurzuTerminyNastenka from "./ZahajeniKurzuTerminyNastenka";

const oswald = Oswald({ subsets: ["latin"], weight: "400" });

export default async function Nastenka() {
  "use cache";
  return (
    <Box id="nastenka">
      <Container>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "stretch",
            gap: 2,
            position: "relative",
            overflow: "hidden",
            pt: 1,
            pb: 1,
          }}
        >
          <ZahajeniKurzuTerminyNastenka />
          <ZahajeniKurzuOstatni />
          <ZahajeniKurzuInostranci />
          <Etesty />
          <NabidkaPrace />
          <DopravniPsycholog />
        </Box>
      </Container>
    </Box>
  );
}
