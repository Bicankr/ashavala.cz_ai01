import { Box, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Image from "next/image";

export default async function ZahajeniKurzuOstatni() {
  const sirka = 50;
  const vyska = 25;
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
        <Typography
          sx={{
            color: "lightgray",
            fontFamily: "oswald",
            pb: 1,
          }}
          variant="h4"
        >
          Ostatní kurzy
        </Typography>
        <Typography>Ostatní kurzy jsou zahajovány průběžně</Typography>
        <br />
        {/* <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            position: "relative",
          }}
        > */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Pictogram src="/Skupiny/AM.svg" />
          <Pictogram src="/Skupiny/A.svg" />
          <Pictogram src="/Skupiny/C.svg" />
          <Pictogram src="/Skupiny/D.svg" />
          <Pictogram src="/Skupiny/B+E.svg" />
          <Pictogram src="/Skupiny/C+E.svg" />
        </Box>
      </CardContent>
    </Card>
  );
}

const Pictogram = (props: { src: string }) => {
  return (
    <Box sx={{ p: 0 }}>
      <Image
        src={props.src}
        alt="Description of the image"
        width={80}
        height={40}
        style={{ maxWidth: "100%", height: "auto" }} // Use this to preserve aspect ratio
      />
    </Box>
  );
};
