"use client";

import { skupinyKomplet } from "@/app/lib/skupiny";
import { TSkupinyVycet } from "@/types/PlatbaType";
import { TSkupinaVlastnosti } from "@/types/Skupiny";
import { IZadatel } from "@/types/ZadatelType";
import {
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Stack,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
interface IFormZadatel extends Partial<IZadatel> {
  rozsireni: boolean;
}
const NabizeneSkupiny = ["AM", "A1", "A2", "A", "B", "B+E", "C", "C+E", "D"];
const skupiny = skupinyKomplet.filter((f) => NabizeneSkupiny.includes(f.nazev));

type TProps = {
  zobrazovatVlastnene: boolean;
  skupinyVlastnene: TSkupinyVycet[];
  skupinyZadane: TSkupinyVycet[];
  callBack: (
    pSkupinyZadane: TSkupinyVycet[],
    pSkupinyVlastnene: TSkupinyVycet[],
  ) => void;
};
export default function PrihlaskaVyberSkupin(props: TProps) {
  const [skupinyVlastnene, setSkupinyVlastnene] = useState(
    props.skupinyVlastnene,
  );
  const [skupinyZadane, setSkupinyZadane] = useState(props.skupinyZadane);

  useEffect(() => {
    setSkupinyVlastnene(props.skupinyVlastnene);
  }, [props.skupinyVlastnene]);

  useEffect(() => {
    setSkupinyZadane(props.skupinyZadane);
  }, [props.skupinyZadane]);

  const callBackZadane = (pSkupinyZadane: TSkupinyVycet[]) => {
    setSkupinyZadane(pSkupinyZadane);
  };
  const DisableZadanaSkupina = (skupina: TSkupinaVlastnosti) => {
    if (props.zobrazovatVlastnene === false) return false;
    if (skupinyVlastnene?.includes(skupina.nazev)) return true;
    if (skupina.zakladniskupina) return false;
    let prunik = skupina.nadrazeneSkupiny.filter((f: TSkupinyVycet) =>
      skupinyZadane?.includes(f),
    );
    if (prunik.length > 0) return true;
    prunik = skupina.vlastneneSkupiny.filter((f: TSkupinyVycet) =>
      skupinyVlastnene?.includes(f),
    );
    if (prunik.length > 0) return false;
    return true;
  };

  const DisableVybrane = (skupina: TSkupinaVlastnosti) => {
    const prunik = skupina.nadrazeneSkupiny.filter((f) =>
      skupinyZadane.includes(f),
    );
    return prunik.length > 0;
  };

  const SkupinyVlastnene = (props: {}) => (
    <Stack>
      <Card
        sx={{
          boxShadow: 10,
          border: 1,
          borderColor: "lightgray",
          m: 0,
          p: 0,
        }}
      >
        <CardContent
          sx={{
            background: "linear-gradient(135deg, #f3f7fa 0%, #c6cfdb 100%)",
          }}
        >
          <Typography variant="subtitle2">Které skupiny máte</Typography>
          <FormGroup>
            <Stack direction={"row"} useFlexGap sx={{ flexWrap: "wrap" }}>
              {skupiny
                .filter((f) => NabizeneSkupiny.includes(f.nazev))
                .filter((f) => f.nazev !== "T")
                .map((skupina) => {
                  return (
                    <Stack
                      key={skupina.nazev}
                      direction={"column"}
                      useFlexGap
                      sx={{ flexWrap: "wrap" }}
                    >
                      <FormControlLabel
                        slotProps={{
                          typography: {
                            sx: { fontWeight: "bold" },
                          },
                        }}
                        sx={{
                          fontWeight: "bold",
                          fontSize: "50px",
                          width: "75px",
                          boxShadow: 1,
                          ":hover": {
                            boxShadow: 10,
                          },
                        }}
                        key={skupina.nazev}
                        control={
                          <Checkbox
                            size="small"
                            key={skupina?.nazev}
                            id={skupina?.nazev}
                            checked={isCheckedVlastnene(skupina?.nazev)}
                            onChange={(e) =>
                              handleChangeVlastnene(
                                skupina?.nazev ?? "",
                                e.target.checked,
                              )
                            }
                          />
                        }
                        label={`${skupina?.nazev} `}
                      />
                      <Image
                        alt={skupina.nazev}
                        key={skupina.nazev + "zadane"}
                        src={`/Skupiny/${skupina.nazev}.svg`}
                        width={40}
                        height={40}
                        style={{
                          objectFit: "contain",
                          opacity: isCheckedVlastnene(skupina?.nazev)
                            ? 1
                            : 0.25,
                        }}
                      />
                    </Stack>
                  );
                })}
            </Stack>
          </FormGroup>
        </CardContent>
      </Card>
    </Stack>
  );

  const SkupinyZadane = (props: {
    callBack: (skupinyZadane: TSkupinyVycet[]) => void;
  }) => (
    <Card
      sx={{
        boxShadow: 10,
        background: "linear-gradient(135deg, #f3f7fa 0%, #c6cfdb 100%)",

        borderColor: "lightgray",
        m: 0,
        p: 0,
      }}
    >
      <CardContent>
        <Typography variant="subtitle2">Které skupiny chcete</Typography>
        <FormGroup>
          <Stack direction={"row"} useFlexGap sx={{ flexWrap: "wrap" }}>
            {skupiny
              .filter((f) => f.nazev !== "T")
              .map((skupina) => {
                return (
                  <Stack direction={"column"} key={skupina.nazev}>
                    <FormControlLabel
                      slotProps={{
                        typography: {
                          sx: { fontWeight: "bold" },
                        },
                      }}
                      sx={{
                        width: "75px",
                        boxShadow: 1,
                        ":hover": {
                          boxShadow: DisableZadanaSkupina(skupina) ? null : 10,
                        },
                      }}
                      disabled={DisableZadanaSkupina(skupina)}
                      key={skupina.nazev}
                      control={
                        <Checkbox
                          size="small"
                          disabled={isCheckedVlastnene(skupina?.nazev)}
                          key={skupina?.nazev}
                          id={skupina?.nazev}
                          checked={isCheckedZadane(skupina?.nazev)}
                          onChange={(e) =>
                            handleChangeZadane(
                              skupina?.nazev ?? "",
                              e.target.checked,
                            )
                          }
                        />
                      }
                      label={`${skupina?.nazev} `}
                    />
                    <Image
                      alt={skupina.nazev}
                      key={skupina.nazev + "zadane"}
                      src={`/Skupiny/${skupina.nazev}.svg`}
                      width={40}
                      height={40}
                      style={{
                        objectFit: "contain",
                        opacity: isCheckedZadane(skupina?.nazev) ? 1 : 0.25,
                      }}
                    />
                  </Stack>
                );
              })}
          </Stack>
        </FormGroup>
      </CardContent>
    </Card>
  );

  const skupinyKJ = ["A", "B", "B+E"];

  const isCheckedVlastnene = (skupinaNazev: TSkupinyVycet) => {
    if (props.zobrazovatVlastnene === false) return false;
    return skupinyVlastnene?.includes(skupinaNazev);
  };

  const isCheckedZadane = (skupinaNazev: TSkupinyVycet) => {
    return skupinyZadane?.includes(skupinaNazev);
  };

  const handleChangeVlastnene = (
    skupinaNazev: TSkupinyVycet,
    checked: boolean,
  ) => {
    let newSkupinyVlastnene =
      skupinyVlastnene?.filter((f) => f !== skupinaNazev) ?? [];
    if (checked) {
      newSkupinyVlastnene.push(skupinaNazev);
      const skupina = skupiny.find((f) => f.nazev === skupinaNazev);
      if (skupina) {
        for (const nazev of skupina.podrazeneSkupiny) {
          newSkupinyVlastnene = newSkupinyVlastnene.filter((f) => f !== nazev);
          newSkupinyVlastnene.push(nazev);
        }
      }
    } else {
      const skupina = skupiny.find((f) => f.nazev === skupinaNazev);
      if (skupina) {
        for (const nazev of skupina.nadrazeneSkupiny) {
          newSkupinyVlastnene = newSkupinyVlastnene.filter((f) => f !== nazev);
        }
      }
    }
    setSkupinyVlastnene(newSkupinyVlastnene);
    setSkupinyZadane([]);
    props.callBack(newSkupinyVlastnene, skupinyZadane);
  };

  const handleChangeZadane = (
    skupinaNazev: TSkupinyVycet,
    checked: boolean,
  ) => {
    let newSkupinyZadane = skupinyZadane.filter((f) => f !== skupinaNazev);
    if (checked) {
      newSkupinyZadane.push(skupinaNazev);
      const skupina = skupiny.find((f) => f.nazev === skupinaNazev);
      if (skupina) {
        for (const nazev of skupina.podrazeneSkupiny) {
          newSkupinyZadane = newSkupinyZadane.filter((f) => f !== nazev);
          // newSkupinyZadane.push(nazev);
        }
        for (const nazev of skupina.nadrazeneSkupiny) {
          newSkupinyZadane = newSkupinyZadane.filter((f) => f !== nazev);
        }
      }
    } else {
      const skupina = skupiny.find((f) => f.nazev === skupinaNazev);
      if (skupina) {
        for (const nazev of skupina.nadrazeneSkupiny) {
          newSkupinyZadane = newSkupinyZadane.filter((f) => f !== nazev);
        }
      }
    }
    setSkupinyZadane(newSkupinyZadane);
    props.callBack(skupinyVlastnene, newSkupinyZadane);
  };

  return (
    <>
      <Stack
        spacing={1}
        direction={{ sm: "column" }}
        sx={{
          m: 0,
          p: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {props.zobrazovatVlastnene ? <SkupinyVlastnene /> : null}
        <SkupinyZadane callBack={callBackZadane} />
      </Stack>
    </>
  );
}
