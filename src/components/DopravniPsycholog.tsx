import dbConnect from "@/lib/dbConnect";
import { LocalPhoneOutlined } from "@mui/icons-material";
import { Button, Stack, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

export default async function DopravniPsycholog() {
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
          Dopravní psycholog
        </Typography>
        <Typography>PhDr. Roman Hradil</Typography>
        <Typography>Kosmonautů 989/8, Olomouc</Typography>
        <br />
        <a href="tel:+420723790414">
          <Stack direction={"row-reverse"}>
            <Button
              sx={{ textTransform: "none", width: "140px" }}
              startIcon={<LocalPhoneOutlined />}
              variant="contained"
            >
              723 790 414
            </Button>
          </Stack>
        </a>
      </CardContent>
    </Card>
  );
}
