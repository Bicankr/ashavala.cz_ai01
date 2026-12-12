"use client";
import { Diamond, Group, ThumbUp } from "@mui/icons-material";
import {
  Button,
  Container,
  Link,
  Stack,
  Typography,
  Zoom,
} from "@mui/material";
import Box from "@mui/material/Box";
import useEmblaCarousel from "embla-carousel-react";
import { Oswald } from "next/font/google";
import Image from "next/image";
import React from "react";
import Carousel from "./Carousel";
import { ChlubCard } from "./HmomeLib";

const oswald = Oswald({ subsets: ["latin"], weight: "400" });

export default function Home(props: { img?: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel();
  return (
    <Box sx={{ scrollMarginTop: { xs: "80px", sm: "80px" } }} id="home">
      <Container sx={{ mt: 1 }}>
        <Carousel
          slides={[
            {
              id: "uvod",
              image: "/VozovyPark.webp",
              title: "Autoškola Havala",
              description: "Komplexní autoškola",
              cta: { label: "Přihláška", href: "#prihlaska" },
              secondaryCta: { label: "Ceník", href: "#cenik" },
            },
            {
              id: "vozidla",
              image: "/olomouc-kamiq.png",
              title: "Autoškola Havala",
              description: "Moderní vozidla",
              cta: { label: "Prohlédnout", href: "/#vozidla" },
              secondaryCta: { label: "Ceník", href: "#cenik" },
            },
            {
              id: "skoleni",
              image: "/SkoleniRidicu.webp",
              title: "Školení řidičů",
              description: "Školení řidičů",
              cta: { label: "Přihláška", href: "/#prihlaska" },
              secondaryCta: { label: "Ceník", href: "#cenik" },
            },
            {
              id: "motorky",
              image: "/VycvikMotorky.webp",
              title: "Výcvik pro skupiny A",
              description: "Výcvik pro skupiny A",
              cta: { label: "Přihláška", href: "/#prihlaska" },
              secondaryCta: { label: "Ceník", href: "#cenik" },
            },
          ]}
        />
      </Container>
    </Box>
  );
}

export const HeroText = () => {
  return (
    <Container maxWidth="lg">
      <Box
        component="section"
        sx={{
          position: "relative",
          width: "100%",
          height: "80vh", // Výška 80 % obrazovky (můžete změnit na 100vh pro úplný full-screen)
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          mt: 10,
        }}
      >
        {/* Optimalizovaný Next.js Obrázek na pozadí */}
        <Image
          src="/olomouc-kamiq.png"
          alt="Úvodní obrázek webu"
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
            zIndex: -2,
          }}
        />

        <Box
          sx={{
            maxWidth: { xs: "100%", md: "50%", borderRadius: "5px" },
            p: 3,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            m: { xs: 1, sm: 3 },
          }}
        >
          <Typography
            sx={{
              color: "whitesmoke",
              fontSize: "12px",
              fontWidth: "bold",
              fontFamily: "Arial, sans-serif",
              fontWeight: "bold",
            }}
          >
            AUTOŠKOLA A ŠKOLICÍ STŘEDISKO HAVALA - OLOMOUC
          </Typography>
          <Zoom in={true}>
            <Typography
              sx={{
                color: "whitesmoke",
                fontSize: "35px",
                fontWeight: "bold",
                fontFamily: "oswald",
              }}
            >
              AUTOŠKOLA HAVALA
            </Typography>
          </Zoom>
          <Zoom in={true} style={{ transitionDelay: "500ms" }}>
            <Typography
              sx={{
                color: "rgb(55, 155, 255, 1)",
                fontSize: "25px",
                fontWeight: "bold",
                fontFamily: "oswald",
              }}
            >
              VÁŠ ŘIDIČÁK
            </Typography>
          </Zoom>
          <Stack direction="row" spacing={2} sx={{ justifyContent: "center" }}>
            <ChlubCard
              icon={Diamond}
              nadpis="25+"
              text="let zkušeností"
              color="gold"
            />
            <ChlubCard
              icon={Group}
              nadpis="20 000+"
              text="absolventů"
              color="white"
            />
            <ChlubCard
              icon={ThumbUp}
              nadpis="99%+"
              text="úspěšnost"
              color="lightgreen"
            />
          </Stack>
          <Typography
            sx={{
              color: "whitesmoke",
              fontSize: "16px",
              fontWeight: "bold",
              fontStyle: "italic",
            }}
          >
            Začněte s jistotou.
            <br />
            Od první jízdy až ke zkoušce.
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: "20px" }}>
            <Link href="#prihlaska">
              <Button
                variant="contained"
                sx={{
                  textTransform: "none",
                  backgroundColor: "rgb(55, 155, 255, 1)",
                  color: "white",
                }}
              >
                Chci začít
              </Button>
            </Link>
            <Link href="#cenik">
              <Button
                variant="outlined"
                sx={{
                  textTransform: "none",
                  color: "white",
                  borderColor: "white",
                }}
              >
                Ceník
              </Button>
            </Link>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};

const CustomBox = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>((props, ref) => (
  <div ref={ref} {...props}>
    <HeroText />
  </div>
));

function Home1(props: { img?: string }) {
  return (
    <Container maxWidth="lg" id="home">
      <Box
        sx={{
          position: { xs: "relative", sm: "relative" },
          overflow: "hidden",
          display: "flex",
          color: "#fff",
          height: { xs: "auto", sm: "auto" },
          mt: "80px",
          zIndex: 1,
        }}
      >
        <Image
          src={props.img === "den" ? "/VozovyPark.webp" : "/olomouc-kamiq.png"}
          alt="Autoškola Havala Olomouc"
          fill
          priority
          style={{
            objectFit: "cover",
            objectPosition: "center",
            zIndex: -2,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0)",
            zIndex: -1,
          }}
        />

        <Container sx={{ textAlign: "center" }} disableGutters>
          <CustomBox />
        </Container>
      </Box>
    </Container>
  );
}
