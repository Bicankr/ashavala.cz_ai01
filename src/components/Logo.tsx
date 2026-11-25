import { Button } from "@mui/material";
import Image from "next/image";

export function Logo() {
  return (
    <>
      <Button component={"a"} href="#home">
        <Image
          src="/LogoAutoskola2.svg"
          alt="Název firmy"
          width={180}
          height={46}
          priority
        />
      </Button>
    </>
  );
}
