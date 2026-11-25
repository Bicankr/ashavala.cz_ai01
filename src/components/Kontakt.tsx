"use client";
import {
  LocalPhoneOutlined,
  LocationOnOutlined,
  MailOutlined,
} from "@mui/icons-material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Button, Grid } from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function Kontakt() {
  const gridSize = { xs: 12, sm: 12, md: 12, lg: 12 };
  return (
    <Box sx={{ scrollMarginTop: { xs: "80px", sm: "80px" } }} id="kontakt">
      <Container sx={{ mt: 1 }}>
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
                  Kontakt
                </Typography>
              </Box>
            </Grid>
            <Grid container spacing={2}>
              <Grid size={gridSize}>
                <a href="tel:+420775937147">
                  <Button
                    sx={{ textTransform: "none", width: "140px" }}
                    startIcon={<LocalPhoneOutlined />}
                    variant="contained"
                  >
                    775 937 147
                  </Button>
                </a>
              </Grid>
              <Grid size={gridSize}>
                <a href="tel:+420774693253">
                  <Button
                    sx={{ textTransform: "none", width: "140px" }}
                    startIcon={<LocalPhoneOutlined />}
                    variant="contained"
                  >
                    774 693 253
                  </Button>
                </a>
              </Grid>
              <Grid size={gridSize}>
                <a href="mailto: autoskola@ashavala.cz">
                  <Button
                    sx={{ textTransform: "none", width: "200px" }}
                    startIcon={<MailOutlined />}
                    variant="contained"
                  >
                    autoskola@ashavala.cz
                  </Button>
                </a>
              </Grid>
              <Grid size={gridSize}>
                <Button
                  variant="contained"
                  startIcon={<LocationOnOutlined />}
                  sx={{ textTransform: "none", width: "350px" }}
                >
                  <a
                    target="_blank"
                    href="https://mapy.com/cs/turisticka?source=addr&id=11159404&ds=1&x=17.2680764&y=49.5894074&z=16.5"
                    aria-label="Otevřít polohu v Mapy.com"
                  >
                    Třída Kosmonautů 989/8, 779 00 Olomouc
                  </a>
                </Button>
              </Grid>
            </Grid>
            <br />
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

type TFAQ = {
  otazka: string;
  odpoved: string;
};

const renderAccordionList = (items: TFAQ[]) =>
  items.map((item) => (
    <Accordion key={item.otazka}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="subtitle2">{item.otazka}</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Typography>{item.odpoved}</Typography>
      </AccordionDetails>
    </Accordion>
  ));
