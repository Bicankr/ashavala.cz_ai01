import { db } from "@/lib/mysql";
import { Box, Container, Grid, Typography } from "@mui/material";
import type { RowDataPacket } from "mysql2";
import PrihlaskaSkoleniClient from "./PrihlaskaSkoleniClient";

export default async function PrihlaskaSkoleni() {
  "use cache";

  const [rows] = await db.execute<RowDataPacket[]>(
    "SELECT * FROM `wp_ah_skoleni` WHERE `datum` > CURDATE() and zobrazit = 1 order by datum desc",
  );

  return (
    <Box id="prihlaskaskoleni" sx={{ mt: 5 }}>
      <Container sx={{ mt: 13 }}>
        <Box
          sx={{
            display: "flex",
            width: "100%",
          }}
        >
          <Grid container spacing={2} sx={{ width: "100%" }}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <Box
                sx={{
                  width: "100%",
                  p: 3,
                  textAlign: "center",
                  backgroundColor: "rgb(0, 0, 0 , 30%)",
                  mt: 1,
                  borderRadius: 2,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "lightgray",
                    fontFamily: "oswald",
                  }}
                  variant="h4"
                >
                  Přihláška na školení řidičů
                </Typography>
              </Box>
            </Grid>

            {rows.map(async (row, index) => {
              const [res] = await db.execute<RowDataPacket[]>(
                "SELECT COUNT(*) AS pocet FROM `wp_ah_skoleni_pol` WHERE `id_skoleni` = ?",
                [row.id],
              );
              const pocet = 30 - Number(res[0]?.pocet ?? 0);

              if (pocet <= 0) {
                return null;
              }

              return (
                <Grid
                  key={row.id ?? `row-${index}`}
                  size={{ xs: 6, sm: 4, md: 3 }}
                >
                  <PrihlaskaSkoleniClient
                    misto={row.misto}
                    datum={row.datum}
                    pocet={pocet}
                    id_skoleni={row.id}
                  />
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
