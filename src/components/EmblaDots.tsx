import { Container } from "@mui/material";
import type { UseEmblaCarouselType } from "embla-carousel-react";
import { useEffect, useState } from "react";
type EmblaDotsProps = {
  emblaApi: UseEmblaCarouselType[1];
};

export function EmblaDots({ emblaApi }: EmblaDotsProps) {
  const [positions, setPositions] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const updateSelection = () => {
      setSelected(emblaApi.selectedScrollSnap());
    };

    const updatePositions = () => {
      setPositions(emblaApi.scrollSnapList());
      updateSelection();
    };

    updatePositions();
    emblaApi.on("select", updateSelection);
    emblaApi.on("reInit", updatePositions);

    return () => {
      emblaApi.off("select", updateSelection);
      emblaApi.off("reInit", updatePositions);
    };
  }, [emblaApi]);

  return (
    <Container sx={{ backgroundColor: "red" }}>
      {positions.map((_, index) => (
        <button
          key={index}
          type="button"
          className="embla__dot"
          aria-label={`Přejít na pozici ${index + 1}`}
          aria-current={index === selected ? "true" : undefined}
          onClick={() => emblaApi?.scrollTo(index)}
        />
      ))}
    </Container>
  );
}
