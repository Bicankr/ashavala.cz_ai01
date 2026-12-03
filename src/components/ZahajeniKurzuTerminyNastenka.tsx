import dbConnect from "@/lib/dbConnect";
import { ZahajeniKurzuTerminy } from "@/models/ZahajeniKurzuTerminyModel";
import { Stack, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import dayjs from "dayjs";
import Image from "next/image";

export default async function ZahajeniKurzuTerminyNastenka() {
  await dbConnect();
  const ted = Date.now();
  const terminy = await ZahajeniKurzuTerminy.find({ datum: { $gt: ted } })
    .sort("datum")
    .limit(3);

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
          Zahájení kurzů sk. B
        </Typography>
        {terminy.map((termin, i) => (
          <Stack direction={"row"} key={JSON.stringify(termin.datum)}>
            <Typography sx={{ width: 130, textAlign: "right" }}>
              {dayjs(termin.datum).format("D.MM.YYYY HH:mm")}
            </Typography>
          </Stack>
        ))}

        <Stack direction={"row-reverse"}>
          <Image
            src="/vozy/Scala4SY5934Uhel.webp"
            width={200}
            alt="Scala"
            height={113}
            style={{ height: "auto" }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}
