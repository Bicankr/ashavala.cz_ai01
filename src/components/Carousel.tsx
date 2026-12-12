"use client";

import { ButtonBase } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = {
  id: string;
  image: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export default function Carousel({ slides }: { slides: readonly HeroSlide[] }) {
  const [snaps, setSnaps] = useState<number[]>([]);
  const startIndex = slides.length > 1 ? 1 : 0;

  const [viewportRef, embla] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000 }),
  ]);
  const [selected, setSelected] = useState(startIndex);

  useEffect(() => {
    if (!embla) return;

    const updateSelected = () => setSelected(embla.selectedScrollSnap());
    const updateSnaps = () => {
      setSnaps(embla.scrollSnapList());
      updateSelected();
    };

    updateSnaps();

    const sync = () => setSelected(embla.selectedScrollSnap());
    sync();
    embla.on("select", sync);
    embla.on("reInit", sync);

    return () => {
      embla.off("select", sync);
      embla.off("reInit", sync);
    };
  }, [embla]);

  if (!slides.length) return null;

  return (
    <Box component="section" aria-label="Hlavní nabídka">
      <Box ref={viewportRef} sx={{ overflow: "hidden", borderRadius: 3 }}>
        <Box sx={{ display: "flex", touchAction: "pan-y pinch-zoom" }}>
          {slides.map((slide, index) => {
            const odkaz = String(slide.cta?.href);
            return (
              <Box
                key={slide.id}
                aria-hidden={index !== selected}
                sx={{
                  flex: "0 0 100%",
                  minWidth: 0,
                  minHeight: { xs: 420, md: 560 },
                  position: "relative",
                  display: "flex",
                  alignItems: "flex-end",
                  bgcolor: "#18212c",
                  color: "#fff",
                }}
              >
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  sizes="100vw"
                  draggable={false}
                  loading={index === 0 ? "eager" : "lazy"}
                  style={{ objectFit: "cover" }}
                />
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(0deg, rgba(0,0,0,.28), rgba(0,0,0,.18))",
                  }}
                />
                <Stack
                  spacing={2}
                  sx={{
                    position: "relative",
                    maxWidth: 680,
                    p: { xs: 3, md: 7 },
                    alignItems: "flex-start",
                    background:
                      "linear-gradient(0deg, rgba(0,0,0,.58), rgba(0,0,0,.18))",
                  }}
                >
                  <Typography
                    component="h2"
                    variant="h3"
                    sx={{ fontSize: { xs: "2rem", md: "3.5rem" } }}
                  >
                    {slide.title}
                  </Typography>
                  <Typography variant="body1">{slide.description}</Typography>
                  {slide.cta && (
                    <Stack direction="row" spacing={1} useFlexGap>
                      <Button
                        component={"a"}
                        href={odkaz}
                        variant="contained"
                        tabIndex={index === selected ? undefined : -1}
                      >
                        {slide.cta.label}
                      </Button>
                      {slide.secondaryCta && (
                        <Button
                          component="a"
                          href={slide.secondaryCta.href}
                          variant="outlined"
                          color="inherit"
                          tabIndex={index === selected ? undefined : -1}
                        >
                          {slide.secondaryCta.label}
                        </Button>
                      )}
                    </Stack>
                  )}
                </Stack>
              </Box>
            );
          })}
        </Box>
      </Box>
      {snaps.length > 1 && (
        <Box
          role="group"
          aria-label="Výběr snímku"
          sx={{ display: "flex", justifyContent: "center", mt: 1 }}
        >
          {snaps.map((_, index) => (
            <ButtonBase
              key={index}
              type="button"
              aria-label={`Přejít na snímek ${index + 1}`}
              aria-current={selected === index ? "true" : undefined}
              onClick={() => embla?.scrollTo(index)}
              sx={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                "&.Mui-focusVisible": { outline: "2px solid currentColor" },
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: selected === index ? "black" : "white",
                }}
              />
            </ButtonBase>
          ))}
        </Box>
      )}{" "}
    </Box>
  );
}
