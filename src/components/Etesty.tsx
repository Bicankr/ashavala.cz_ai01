import dbConnect from "@/lib/dbConnect";
import { Link } from "@mui/icons-material";
import { Button, Stack, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

export default async function Etesty() {
  await dbConnect();

  return (
    <Card
      sx={{
        width: 320,
        borderRadius: 2,
        background: "linear-gradient(135deg, #406f9e 0%, #97aecc 100%)",
        color: "#fff",
        p: 1,
      }}
    >
      <CardContent sx={{ p: 1 }}>
        <Typography variant="h5" sx={{ color: "#000099" }}></Typography>
        <Typography
          sx={{
            color: "lightgray",
            fontFamily: "oswald",
            pb: 1,
          }}
          variant="h4"
        >
          E-testy
        </Typography>
        <Typography>Oficiální e-testy na webu ministerstva dopravy</Typography>
        <br />
        <a href="https://etesty.md.gov.cz/" target="_blank">
          <Stack direction={"row-reverse"}>
            <Button
              variant="contained"
              sx={{ textTransform: "none" }}
              startIcon={<Link />}
            >
              E-testy mdcr.cz
            </Button>
          </Stack>
        </a>
      </CardContent>
    </Card>
  );
}
