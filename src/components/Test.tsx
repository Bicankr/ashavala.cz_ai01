"use client";

import { Box, ButtonBase } from "@mui/material";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

const slides = ["První snímek", "Druhý snímek", "Třetí snímek"];

export default function Carousel() {
  const [viewportRef, embla] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!embla) return;

    const updateSelected = () => setSelected(embla.selectedScrollSnap());
    const updateSnaps = () => {
      setSnaps(embla.scrollSnapList());
      updateSelected();
    };

    updateSnaps();
    embla.on("select", updateSelected);
    embla.on("reInit", updateSnaps);

    return () => {
      embla.off("select", updateSelected);
      embla.off("reInit", updateSnaps);
    };
  }, [embla]);

  return (
    <Box component="section" aria-label="Karusel">
      <Box ref={viewportRef} sx={{ overflow: "hidden", borderRadius: 2 }}>
        <Box sx={{ display: "flex", touchAction: "pan-y pinch-zoom" }}>
          {slides.map((slide) => (
            <Box
              key={slide}
              sx={{
                flex: "0 0 100%",
                minWidth: 0,
                minHeight: 220,
                display: "grid",
                placeItems: "center",
                bgcolor: "action.hover",
              }}
            >
              {slide}
            </Box>
          ))}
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
                  bgcolor:
                    selected === index ? "primary.main" : "text.disabled",
                }}
              />
            </ButtonBase>
          ))}
        </Box>
      )}
    </Box>
  );
}
