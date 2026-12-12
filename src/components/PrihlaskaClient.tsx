"use client";

import { PotvrzeniPrihlasky } from "@/lib/mail";
import { TSkupinyVycet } from "@/types/PlatbaType";
import { IZadatel, TTypSluzby, zZadatel } from "@/types/ZadatelType";
import { CheckCircleOutlineOutlined, Close } from "@mui/icons-material";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import {
  Alert,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { submitZadatel } from "../actions/ZadatelActions";
import { AutoForm } from "./AutoForm";
import PrihlaskaVyberSkupin from "./PrihlaskaVyberSkupin";

export default function PrihlaskaClient({
  initialSkupina,
}: {
  initialSkupina?: string;
}) {
  // const defaultValuesTest: IZadatel = {
  //   jmeno: "Franta",
  //   prijmeni: "Vopršálek",
  //   email: "pavel.zednik@gmail.com",
  //   telefon: "732156547",
  //   skupinyzadane: ["B+E"],
  //   skupinyvlastnene: ["B"],
  //   datumnarozeni: dayjs().format("2000-10-10"),
  //   mistonarozeni: "Olomouc",
  //   rodnecislo: "1234567890",
  //   ulice: "Kozí",
  //   obec: "Olomouc",
  //   smerovacicislo: "77900",
  //   obecniuradrp: "Olomouc",
  //   statniobcanstvi: "CR",
  //   dokladtotoznosti: "123456789",
  // } as IZadatel;

  const defaultValuesTest = {} as IZadatel;

  const [defaultValues, setDefaultValues] = useState(defaultValuesTest);

  const [value, setValue] = React.useState("vycvik" as TTypSluzby);
  const [skupinyVlastnene, setSkupinyVlastnene] = useState(
    (defaultValues.skupinyvlastnene as TSkupinyVycet[] | undefined) ?? [],
  );
  const [skupinyZadane, setSkupinyZadane] = useState(
    (defaultValues.skupinyzadane as TSkupinyVycet[] | undefined) ?? [],
  );
  const [openVycvik, setOpenVycvik] = useState(false);
  const [res, setRes] = useState({} as IZadatel);
  const [typSluzby, setTypSluzby] = useState("vycvik" as TTypSluzby);

  useEffect(() => {
    const platneSkupiny: TSkupinyVycet[] = [
      "AM",
      "A1",
      "A2",
      "A",
      "B",
      "B+E",
      "C",
      "C+E",
      "D",
    ];
    if (initialSkupina && platneSkupiny.includes(initialSkupina as TSkupinyVycet)) {
      setSkupinyZadane([initialSkupina as TSkupinyVycet]);
    }
  }, [initialSkupina]);

  const callBack = (
    pSkupinyVlastnene: TSkupinyVycet[],
    pSkupinyZadane: TSkupinyVycet[],
  ) => {
    setSkupinyVlastnene(pSkupinyVlastnene);
    setSkupinyZadane(pSkupinyZadane);
  };
  const handleSubmit = async (data: any) => {
    const newData = structuredClone(data) as IZadatel;
    newData.skupinyzadane = skupinyZadane as TSkupinyVycet[];
    newData.skupinyvlastnene = skupinyVlastnene as TSkupinyVycet[];
    newData.typsluzby = typSluzby;
    const res = await submitZadatel(newData);
    if (res.success) {
      PotvrzeniPrihlasky(newData);
      setRes(res.data as IZadatel);
      setOpenVycvik(true);
      setDefaultValues({} as IZadatel);
      setSkupinyVlastnene([]);
      setSkupinyZadane([]);
    } else {
      toast.error(res.error);
    }
  };

  const Vycvik = () => {
    return (
      <>
        <Dialog
          open={openVycvik}
          onClose={() => {
            setOpenVycvik(false);
          }}
          onClick={() => setOpenVycvik(false)}
        >
          <DialogContent>
            <DialogTitle sx={{ position: "relative", pr: 6 }}>
              Přihláška přijata
              <IconButton
                aria-label="Zavřít dialog"
                onClick={() => setOpenVycvik(false)}
                sx={{
                  position: "absolute",
                  right: 8,
                  top: 8,
                  color: "text.secondary",
                }}
              >
                <Close />
              </IconButton>
            </DialogTitle>
            <>
              <Alert
                icon={<CheckCircleOutlineOutlined fontSize="inherit" />}
                severity="success"
              >
                Děkujeme za přihlášku. Na adresu {res.email} bylo zasláno
                potvrzení přijetí přihlášky na{" "}
                {value === "vycvik"
                  ? "výcvik"
                  : value === "kondicnijizdy"
                    ? "kondiční jízdy"
                    : value === "prezkouseni"
                      ? "přezkoušení"
                      : "školení začínajících řidičů"}{" "}
                pro skupin
                {skupinyZadane?.length > 1 ? "y" : "u"}{" "}
                {res.skupinyzadane?.join(", ")}.
              </Alert>
              <br />
              <Table size="small">
                <TableBody>
                  <TableRow>
                    <TableCell>Jméno</TableCell>
                    <TableCell>{res.jmeno}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Příjmení</TableCell>
                    <TableCell>{res.prijmeni}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>E-mail</TableCell>
                    <TableCell>{res.email}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Telefon</TableCell>
                    <TableCell>{res.telefon}</TableCell>
                  </TableRow>
                  {value !== "kondicnijizdy" ? (
                    <>
                      <TableRow>
                        <TableCell>Datum narození</TableCell>
                        <TableCell>
                          {dayjs(res.datumnarozeni).format("DD.MM.YYYY")}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Místo narození</TableCell>
                        <TableCell>{res.mistonarozeni}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Rodné číslo</TableCell>
                        <TableCell>{res.rodnecislo}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Ulice</TableCell>
                        <TableCell>{res.ulice}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Obec</TableCell>
                        <TableCell>{res.obec}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Směrovací číslo</TableCell>
                        <TableCell>{res.smerovacicislo}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Obec s r.p.</TableCell>
                        <TableCell>{res.obecniuradrp}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Směrovací číslo</TableCell>
                        <TableCell>{res.smerovacicislo}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Státní občanství</TableCell>
                        <TableCell>{res.statniobcanstvi}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Doklad totožnosti</TableCell>
                        <TableCell>{res.dokladtotoznosti}</TableCell>
                      </TableRow>
                    </>
                  ) : null}
                </TableBody>
              </Table>
            </>
          </DialogContent>
        </Dialog>
        <Box
          sx={{
            width: "100%",
          }}
        >
          <Box sx={{ mx: "auto" }}>
            <PrihlaskaVyberSkupin
              zobrazovatVlastnene={true}
              callBack={callBack}
              skupinyVlastnene={skupinyVlastnene}
              skupinyZadane={skupinyZadane}
            />
          </Box>
          <Typography
            variant="h6"
            sx={{
              mx: "auto",
              maxWidth: "400px",
              mt: 2,
              textAlign: "center",
            }}
          >
            Vaše údaje
          </Typography>

          <Box
            sx={{
              mx: "auto",
              maxWidth: "400px",
              mt: 1,
              backgroundColor: "white",
              background: "linear-gradient(135deg, #f3f7fa 0%, #c6cfdb 100%)",
              p: 1,
            }}
          >
            <AutoForm
              schema={zZadatel}
              zobrazitPole={[
                "jmeno",
                "prijmeni",
                "email",
                "datumnarozeni",
                "mistonarozeni",
                "rodnecislo",
                "ulice",
                "obec",
                "smerovacicislo",
                "obecniuradrp",
                "statniobcanstvi",
                "dokladtotoznosti",
                "telefon",
              ]}
              onSubmit={handleSubmit}
              defaultValues={defaultValues}
              submitText="Odeslat přihlášku"
              visibleTags={["vycvik"]}
            />
          </Box>
        </Box>
      </>
    );
  };
  const Prezkouseni = () => {
    return (
      <Box
        sx={{
          width: "100%",
        }}
      >
        <Box sx={{ mx: "auto" }}>
          <PrihlaskaVyberSkupin
            zobrazovatVlastnene={false}
            callBack={callBack}
            skupinyVlastnene={skupinyVlastnene}
            skupinyZadane={skupinyZadane}
          />
        </Box>
        <Typography
          variant="h6"
          sx={{
            mx: "auto",
            maxWidth: "400px",
            mt: 2,
            textAlign: "center",
          }}
        >
          Vaše údaje
        </Typography>

        <Box
          sx={{
            mx: "auto",
            maxWidth: "400px",
            mt: 1,
            backgroundColor: "white",
            p: 1,
          }}
        >
          <AutoForm
            zobrazitPole={[
              "jmeno",
              "prijmeni",
              "email",
              "datumnarozeni",
              "mistonarozeni",
              "rodnecislo",
              "ulice",
              "obec",
              "smerovacicislo",
              "obecniuradrp",
              "statniobcanstvi",
              "dokladtotoznosti",
              "telefon",
            ]}
            schema={zZadatel}
            onSubmit={handleSubmit}
            defaultValues={defaultValues}
            submitText="Odeslat přihlášku"
            visibleTags={["prezkouseni"]}
          />
        </Box>
      </Box>
    );
  };
  const KondicniJizdy = () => {
    return (
      <Box
        sx={{
          width: "100%",
        }}
      >
        <Box sx={{ mx: "auto" }}>
          <PrihlaskaVyberSkupin
            skupinyVlastnene={skupinyVlastnene}
            skupinyZadane={skupinyZadane}
            zobrazovatVlastnene={false}
            callBack={callBack}
          />
        </Box>
        <Typography
          variant="h6"
          sx={{
            mx: "auto",
            maxWidth: "400px",
            mt: 2,
            textAlign: "center",
          }}
        >
          Vaše údaje
        </Typography>

        <Box
          sx={{
            mx: "auto",
            maxWidth: "400px",
            mt: 1,
            backgroundColor: "white",
            p: 1,
          }}
        >
          <AutoForm
            zobrazitPole={["jmeno", "prijmeni", "email", "telefon"]}
            schema={zZadatel}
            onSubmit={handleSubmit}
            defaultValues={defaultValues}
            submitText="Odeslat přihlášku"
            visibleTags={["kondicnijizdy"]}
          />
        </Box>
      </Box>
    );
  };
  const SkoleniZacinajicichRidicu = () => {
    return (
      <Box
        sx={{
          width: "100%",
        }}
      >
        <Box sx={{ mx: "auto" }}>
          <PrihlaskaVyberSkupin
            skupinyVlastnene={skupinyVlastnene}
            skupinyZadane={skupinyZadane}
            zobrazovatVlastnene={false}
            callBack={callBack}
          />
        </Box>
        <Typography
          variant="h6"
          sx={{
            mx: "auto",
            maxWidth: "400px",
            mt: 2,
            textAlign: "center",
          }}
        >
          Vaše údaje
        </Typography>

        <Box
          sx={{
            mx: "auto",
            maxWidth: "400px",
            mt: 1,
            backgroundColor: "white",
            p: 1,
          }}
        >
          <AutoForm
            zobrazitPole={[
              "jmeno",
              "prijmeni",
              "email",
              "datumnarozeni",
              "mistonarozeni",
              "rodnecislo",
              "ulice",
              "obec",
              "smerovacicislo",
              "obecniuradrp",
              "statniobcanstvi",
              "dokladtotoznosti",
              "telefon",
            ]}
            schema={zZadatel}
            onSubmit={handleSubmit}
            defaultValues={defaultValues}
            submitText="Odeslat přihlášku"
            visibleTags={["skolenizacinajicichridicu"]}
          />
        </Box>
      </Box>
    );
  };

  const handleChange = (event: React.SyntheticEvent, newValue: TTypSluzby) => {
    setValue(newValue);
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <>
      <Box sx={{ width: "100%" }}>
        <TabContext value={value}>
          <TabList
            orientation={isMobile ? "vertical" : "horizontal"}
            onChange={handleChange}
            aria-label="keep mounted tabs example"
            sx={{
              borderBottom: 1,
              borderColor: "divider",

              "& .MuiTab-root.Mui-selected": {
                color: "white", // text vybrané záložky
                backgroundColor: "black", // pozadí
                textTransform: "none",
                fontWeight: "bold",
                fontSize: "1rem",
              },
              "& .MuiTab-root:not(.Mui-selected)": {
                color: "text.secondary",
                textTransform: "none",
              },
            }}
          >
            <Tab
              onClick={() => setTypSluzby("vycvik")}
              label="Výcvik pro získání řidičského oprávnění"
              value={"vycvik" as TTypSluzby}
            />
            <Tab
              onClick={() => setTypSluzby("prezkouseni")}
              label="Přezkoušení z odborné způsobilosti"
              value={"prezkouseni" as TTypSluzby}
            />
            <Tab
              onClick={() => setTypSluzby("kondicnijizdy")}
              label="Kondiční jízdy"
              value={"kondicnijizdy" as TTypSluzby}
            />
            <Tab
              onClick={() => setTypSluzby("skolenizacinajicichridicu")}
              label="Školení začínajících řidičů"
              value={"skolenizacinajicichridicu" as TTypSluzby}
            />
          </TabList>
          <TabPanel value="vycvik" keepMounted sx={{ p: 0, maxwidth: "800px" }}>
            <Vycvik />
          </TabPanel>
          <TabPanel
            value="prezkouseni"
            keepMounted
            sx={{ p: 0, maxwidth: "800px" }}
          >
            <Prezkouseni />
          </TabPanel>
          <TabPanel
            value="kondicnijizdy"
            keepMounted
            sx={{ p: 0, maxwidth: "800px" }}
          >
            <KondicniJizdy />
          </TabPanel>
          <TabPanel
            value="skolenizacinajicichridicu"
            keepMounted
            sx={{ p: 0, maxwidth: "800px" }}
          >
            <SkoleniZacinajicichRidicu />
          </TabPanel>
        </TabContext>
      </Box>
    </>
  );
}
