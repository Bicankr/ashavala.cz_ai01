import { Box, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Image from "next/image";

export default async function ZahajeniKurzuInostranci() {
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
          Иностранцы
        </Typography>
        <Typography>
          Если вы не чех, посетите
          <br /> вводную встречу 25 января <br /> 2027 г. в 15:30. <br />
          Адрес: AB Centrum, <br />
          Трида Космонавтов 8,
          <br />
          Оломоуц.
        </Typography>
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
