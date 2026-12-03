import { db } from "@/lib/mysql";
import { Box, Container, Grid, Typography } from "@mui/material";
import type { RowDataPacket } from "mysql2";
import PrihlaskaSkoleniClient from "./PrihlaskaSkoleniClient";

export default async function PrihlaskaSkoleni() {
  "use cache";
  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM `wp_ah_prihlaska_termin` limit 3",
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

              {rows.map((row, index) => (
                <Grid size={{ xs: 6, sm: 4, md: 3 }}>
                  <PrihlaskaSkoleniClient
                    key={index}
                    datum={row.datum}
                    mistokonani={row.mistokonani}
                    pocet={row.pocet}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
    );
  } catch (error) {
    console.error(error);
    return JSON.stringify(error, null, 2);
  }
}
