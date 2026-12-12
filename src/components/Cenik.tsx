import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { Oswald } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { SkupinyData, TSkupinyData } from "../lib/components";
const oswald = Oswald({ subsets: ["latin"], weight: "400" });

const skupinaDoPrihlasky = (skupina: string) => {
  switch (skupina) {
    case "A1/A2 rozšíření":
      return "A2";
    case "A2/A rozšíření":
      return "A";
    case "B foreign":
      return "B";
    case "B/D":
    case "C/D":
      return "D";
    default:
      return skupina;
  }
};

export default async function Cenik() {
  "use cache";
  return (
    <Box sx={{ scrollMarginTop: { xs: "80px", sm: "80px" } }} id="cenik">
      <Container sx={{ mt: 1 }}>
        <Box
          sx={{
            display: "flex",
            width: "100%",
          }}
        >
          <Grid container spacing={2} sx={{ width: "100%" }}>
            <Grid size={{ xs: 12, sm: 12 }}>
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
                  Ceník
                </Typography>
              </Box>
            </Grid>
            {SkupinyData.filter((polozka) => polozka.cenik).map(
              (polozka: TSkupinyData) => (
                <Polozka key={polozka.skupina} {...polozka} />
              ),
            )}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

const Polozka = (props: TSkupinyData) => {
  const skupina = skupinaDoPrihlasky(props.skupina);

  return (
    <Grid size={{ xs: 12, sm: 6 }}>
      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          backgroundColor: "rgb(0, 0, 0 , 10%)",
          background: "linear-gradient(135deg, #406f9e 0%, #97aecc 100%)",
          mt: 1,
          borderRadius: 2,
          pl: 1,
        }}
      >
        <Stack direction="row">
          <div style={{ position: "relative", width: 300, height: 200 }}>
            <Image
              src={props.iconPath}
              alt="Group B"
              fill
              sizes="300px"
              // style={{ objectFit: "cover" }}
            />
          </div>

          <Box
            sx={{
              width: "100%",
            }}
          >
            <Typography
              sx={{
                m: 3,
                fontWeight: "bold",
                fontSize: { xs: 16, sm: 24 },
                color: "black",
              }}
            >
              {props.skupina}
            </Typography>
            <Typography
              sx={{
                m: 3,
                fontWeight: "bold",
                fontSize: { xs: 24, sm: 36 },
                color: "whitesmoke",
              }}
            >
              {new Intl.NumberFormat("cs-CZ").format(props.cena)} Kč
            </Typography>
            <Link
              href={`/?skupina=${encodeURIComponent(skupina)}#prihlaska`}
              aria-label={`Přihlásit se na skupinu ${skupina}`}
              style={{ textDecoration: "none" }}
            >
              <Button
                variant="contained"
                sx={{
                  mb: 2,
                  textTransform: "none",
                  backgroundColor: "rgb(55, 155, 255, 1)",
                }}
              >
                Přihlásit se do skupiny {skupina}
              </Button>
            </Link>
          </Box>
        </Stack>
      </Box>
    </Grid>
  );
};
