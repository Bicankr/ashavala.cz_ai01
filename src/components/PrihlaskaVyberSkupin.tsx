"use client";

import { skupinyKomplet } from "@/app/lib/skupiny";
import { TSkupinyVycet } from "@/types/PlatbaType";
import { TSkupinaVlastnosti } from "@/types/Skupiny";
import {
  Card,
  CardContent,
  Checkbox,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";

const NabizeneSkupiny = [
  "AM",
  "A1",
  "A2",
  "A",
  "B",
  "B+E",
  "B96",
  "C",
  "C+E",
  "D",
];
const skupiny = skupinyKomplet.filter((f) => NabizeneSkupiny.includes(f.nazev));

type TProps = {
  zobrazovatVlastnene: boolean;
  skupinyVlastnene: TSkupinyVycet[];
  skupinyZadane: TSkupinyVycet[];
  callBack: (
    pSkupinyVlastnene: TSkupinyVycet[],
    pSkupinyZadane: TSkupinyVycet[],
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

  const isSelectableGroup = (value: unknown): value is TSkupinyVycet =>
    skupiny.some((skupina) => skupina.nazev === value);

  const parseSelection = (value: unknown): TSkupinyVycet[] => {
    const values = Array.isArray(value)
      ? value
      : typeof value === "string"
        ? value.split(",")
        : [];
    return values.filter(isSelectableGroup);
  };

  const isRequestDisabled = (
    skupina: TSkupinaVlastnosti,
    zadane = skupinyZadane,
    vlastnene = skupinyVlastnene,
  ) => {
    if (props.zobrazovatVlastnene === false) return false;
    if (vlastnene.includes(skupina.nazev)) return true;
    if (skupina.zakladniskupina) return false;
    const maNadrazenouZadanou = skupina.nadrazeneSkupiny.some((nazev) =>
      zadane.includes(nazev),
    );
    if (maNadrazenouZadanou) return true;
    const maVlastnenouNadrazenou = skupina.vlastneneSkupiny.some((nazev) =>
      vlastnene.includes(nazev),
    );
    return !maVlastnenouNadrazenou;
  };

  const updateOwnedSelection = (
    current: TSkupinyVycet[],
    skupinaNazev: TSkupinyVycet,
    checked: boolean,
  ) => {
    let updated = current.filter((nazev) => nazev !== skupinaNazev);
    const skupina = skupiny.find((item) => item.nazev === skupinaNazev);

    if (checked) {
      updated.push(skupinaNazev);
      if (skupina) {
        for (const nazev of skupina.podrazeneSkupiny) {
          updated = updated.filter((item) => item !== nazev);
          updated.push(nazev);
        }
      }
    } else if (skupina) {
      for (const nazev of skupina.nadrazeneSkupiny) {
        updated = updated.filter((item) => item !== nazev);
      }
    }

    return updated;
  };

  const updateRequestedSelection = (
    current: TSkupinyVycet[],
    skupinaNazev: TSkupinyVycet,
    checked: boolean,
  ) => {
    let updated = current.filter((nazev) => nazev !== skupinaNazev);
    const skupina = skupiny.find((item) => item.nazev === skupinaNazev);

    if (checked) {
      updated.push(skupinaNazev);
      if (skupina) {
        for (const nazev of skupina.podrazeneSkupiny) {
          updated = updated.filter((item) => item !== nazev);
        }
        for (const nazev of skupina.nadrazeneSkupiny) {
          updated = updated.filter((item) => item !== nazev);
        }
      }
    } else if (skupina) {
      for (const nazev of skupina.nadrazeneSkupiny) {
        updated = updated.filter((item) => item !== nazev);
      }
    }

    return updated;
  };

  const handleOwnedSelectionChange = (value: unknown) => {
    const nextSelection = parseSelection(value);
    const previousSelection = skupiny
      .map((skupina) => skupina.nazev)
      .filter((nazev) => skupinyVlastnene.includes(nazev));
    let updated = skupinyVlastnene;

    for (const nazev of previousSelection) {
      if (!nextSelection.includes(nazev)) {
        updated = updateOwnedSelection(updated, nazev, false);
      }
    }
    for (const nazev of nextSelection) {
      if (!previousSelection.includes(nazev)) {
        updated = updateOwnedSelection(updated, nazev, true);
      }
    }

    setSkupinyVlastnene(updated);
    setSkupinyZadane([]);
    props.callBack(updated, []);
  };

  const handleRequestedSelectionChange = (value: unknown) => {
    const nextSelection = parseSelection(value);
    const previousSelection = skupiny
      .map((skupina) => skupina.nazev)
      .filter((nazev) => skupinyZadane.includes(nazev));
    let updated = skupinyZadane;

    for (const nazev of previousSelection) {
      if (!nextSelection.includes(nazev)) {
        updated = updateRequestedSelection(updated, nazev, false);
      }
    }
    for (const nazev of nextSelection) {
      if (!previousSelection.includes(nazev)) {
        const skupina = skupiny.find((item) => item.nazev === nazev);
        if (skupina && !isRequestDisabled(skupina, updated)) {
          updated = updateRequestedSelection(updated, nazev, true);
        }
      }
    }

    setSkupinyZadane(updated);
    props.callBack(skupinyVlastnene, updated);
  };

  const SkupinyVlastnene = () => (
    <Card
      sx={{
        width: "100%",
        boxShadow: 10,
        border: 1,
        borderColor: "lightgray",
        m: 0,
        p: 0,
      }}
    >
      <CardContent
        sx={{
          p: 1,
          "&:last-child": { pb: 1 },
          background: "linear-gradient(135deg, #f3f7fa 0%, #c6cfdb 100%)",
        }}
      >
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Které skupiny máte
        </Typography>
        <FormControl fullWidth size="small">
          <InputLabel id="skupiny-vlastnene-label">Skupiny</InputLabel>
          <Select<TSkupinyVycet[]>
            labelId="skupiny-vlastnene-label"
            label="Skupiny"
            multiple
            value={skupiny
              .map((skupina) => skupina.nazev)
              .filter((nazev) => skupinyVlastnene.includes(nazev))}
            onChange={(event) => handleOwnedSelectionChange(event.target.value)}
            renderValue={(selected) => selected.join(", ")}
          >
            {skupiny.map((skupina) => (
              <MenuItem key={skupina.nazev} value={skupina.nazev}>
                <Checkbox
                  checked={skupinyVlastnene.includes(skupina.nazev)}
                  size="small"
                />
                <ListItemText primary={skupina.nazev} sx={{ mr: 1 }} />
                <Image
                  src={`/Skupiny/${skupina.nazev}.svg`}
                  alt=""
                  width={40}
                  height={40}
                  style={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    objectFit: "contain",
                  }}
                />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </CardContent>
    </Card>
  );

  const SkupinyZadane = () => (
    <Card
      sx={{
        width: "100%",
        boxShadow: 10,
        background: "linear-gradient(135deg, #f3f7fa 0%, #c6cfdb 100%)",
        borderColor: "lightgray",
        m: 0,
        p: 0,
      }}
    >
      <CardContent sx={{ p: 1, "&:last-child": { pb: 1 } }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Které skupiny chcete
        </Typography>
        <FormControl fullWidth size="small">
          <InputLabel id="skupiny-zadane-label">Skupiny</InputLabel>
          <Select<TSkupinyVycet[]>
            labelId="skupiny-zadane-label"
            label="Skupiny"
            multiple
            value={skupiny
              .map((skupina) => skupina.nazev)
              .filter((nazev) => skupinyZadane.includes(nazev))}
            onChange={(event) =>
              handleRequestedSelectionChange(event.target.value)
            }
            renderValue={(selected) => selected.join(", ")}
          >
            {skupiny.map((skupina) => (
              <MenuItem
                key={skupina.nazev}
                value={skupina.nazev}
                disabled={isRequestDisabled(skupina)}
              >
                <Checkbox
                  checked={skupinyZadane.includes(skupina.nazev)}
                  size="small"
                />
                <ListItemText primary={skupina.nazev} sx={{ mr: 1 }} />
                <Image
                  src={`/Skupiny/${skupina.nazev}.svg`}
                  alt=""
                  width={40}
                  height={40}
                  style={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    objectFit: "contain",
                  }}
                />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </CardContent>
    </Card>
  );

  return (
    <Stack
      spacing={1}
      direction="column"
      sx={{
        width: "100%",
        maxWidth: "400px",
        mx: "auto",
        my: 0,
        p: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {props.zobrazovatVlastnene ? <SkupinyVlastnene /> : null}
      <SkupinyZadane />
    </Stack>
  );
}
