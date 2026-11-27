import { Box, Container } from "@mui/material";
import { Oswald } from "next/font/google";
import DopravniPsycholog from "./DopravniPsycholog";
import Etesty from "./Etesty";
import PrijmemeUcitele from "./PrijmemeUcitele.tsx";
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
            gap: 2,
            position: "relative",
            overflow: "hidden",
            pt: 1,
            pb: 1,
          }}
        >
          <ZahajeniKurzuTerminyNastenka />
          <ZahajeniKurzuOstatni />
          <PrijmemeUcitele />
          <DopravniPsycholog />
          <Etesty />
        </Box>
      </Container>
    </Box>
  );
}
