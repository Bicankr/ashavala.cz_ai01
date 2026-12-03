"use client";

import { PotvrzeniPrihlasky } from "@/lib/mail";
import { TSkupinyVycet } from "@/types/PlatbaType";
import { IZadatel, TTypSluzby, zZadatel } from "@/types/ZadatelType";
import { CheckCircleOutlineOutlined, Close } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { submitZadatel } from "../actions/ZadatelActions";
import { AutoForm } from "./AutoForm";

export default function PrihlaskaSkoleniClient(props: {
  mistokonani: string;
  datum: Date;
  pocet: number;
}) {
  const defaultValuesTest: IZadatel = {
    jmeno: "Franta",
    prijmeni: "Vopršálek",
    email: "pavel.zednik@gmail.com",
    telefon: "732156547",
    skupinyzadane: ["B+E"],
    skupinyvlastnene: ["B"],
    datumnarozeni: dayjs().format("2000-10-10"),
    mistonarozeni: "Olomouc",
    rodnecislo: "1234567890",
    ulice: "Kozí",
    obec: "Olomouc",
    smerovacicislo: "77900",
    obecniuradrp: "Olomouc",
    statniobcanstvi: "CR",
    dokladtotoznosti: "123456789",
  } as IZadatel;
  const [open, setOpen] = useState(false);
  const [defaultValues, setDefaultValues] = useState(defaultValuesTest);

  const [value, setValue] = React.useState("vycvik" as TTypSluzby);
  const [skupinyVlastnene, setSkupinyVlastnene] = useState(
    defaultValues.skupinyvlastnene as TSkupinyVycet[],
  );
  const [skupinyZadane, setSkupinyZadane] = useState(
    defaultValues.skupinyzadane as TSkupinyVycet[],
  );
  const [openVycvik, setOpenVycvik] = useState(false);
  const [res, setRes] = useState({} as IZadatel);
  const [typSluzby, setTypSluzby] = useState("vycvik" as TTypSluzby);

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
                {skupinyZadane.length > 1 ? "y" : "u"}{" "}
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
            m: 0.5,
            width: 150,
            borderRadius: 2,
            background: "linear-gradient(135deg, #406f9e 0%, #97aecc 100%)",
            color: "#fff",
            p: 1,
          }}
        >
          <Typography>{dayjs(props.datum).format("D.MM.YYYY")}</Typography>
          <Typography>{props.mistokonani}</Typography>
          <Typography>{props.pocet}</Typography>
          <Button
            onClick={() => setOpen(true)}
            sx={{ textTransform: "none", m: 0.5 }}
            color="primary"
            variant="contained"
          >
            Přihlásit se
          </Button>
        </Box>
        <Dialog
          open={open}
          onClose={() => {
            setOpen(false);
          }}
        >
          <Box
            sx={{
              width: "100%",
            }}
          >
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
                  "datumnarozeni",
                  "ulice",
                  "obec",
                  "smerovacicislo",
                  "obecniuradrp",
                  "telefon",
                  "email",
                ]}
                onSubmit={handleSubmit}
                defaultValues={defaultValues}
                submitText="Odeslat přihlášku"
                visibleTags={["vycvik"]}
              />
            </Box>
          </Box>
        </Dialog>
      </>
    );
  };

  const handleChange = (event: React.SyntheticEvent, newValue: TTypSluzby) => {
    setValue(newValue);
  };

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Vycvik />
      </Box>
    </>
  );
}
