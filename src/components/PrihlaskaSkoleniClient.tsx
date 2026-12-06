"use client";

import { PrihlaskaSkoleniCreate } from "@/lib/actions";
import { IZadatelPro, zZadatelPro } from "@/types/ZadatelProType";
import { TTypSluzby } from "@/types/ZadatelType";
import { CheckCircleOutlineOutlined, Close } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import { useState } from "react";
import { toast } from "react-toastify";
import { AutoForm } from "./AutoForm";

export default function PrihlaskaSkoleniClient(props: {
  misto: string;
  datum: Date;
  pocet: number;
  id_skoleni: number;
}) {
  const defaultValuesTest: IZadatelPro = {
    jmeno: "Franta",
    prijmeni: "Křížek",
    ec: "",
    email: "pavel.zednik@gmail.com",
    id_skoleni: 0,
    obec1: "Bystrice",
    obec2: "",
    povereny_ou: "",
    rp: "",
    skupiny: "C+E",
    telefon: "",
  } as IZadatelPro;

  const [open, setOpen] = useState(false);
  const [defaultValues, setDefaultValues] = useState(defaultValuesTest);

  const value = "vycvik" as TTypSluzby;
  const [openVycvik, setOpenVycvik] = useState(false);
  const [res, setRes] = useState({} as IZadatelPro);

  const handleSubmit = async (data: IZadatelPro) => {
    try {
      const result = await PrihlaskaSkoleniCreate({
        ...data,
        id_skoleni: props.id_skoleni,
      });
      if (!result.success) {
        toast.error(result.error);
        return;
      }

      setRes(data);
      setOpen(false);
      setOpenVycvik(true);
      setDefaultValues({} as IZadatelPro);
    } catch {
      toast.error("Přihlášku se nepodařilo odeslat.");
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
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
              Přihláška na školení byla uložena.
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
                        {dayjs(res.narozeni).format("DD.MM.YYYY")}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Ulice</TableCell>
                      <TableCell>{res.ulice}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Obec</TableCell>
                      <TableCell>{res.obec1}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Obec s r.p.</TableCell>
                      <TableCell>{res.povereny_ou}</TableCell>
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
          borderRadius: 2,
          background: "linear-gradient(135deg, #406f9e 0%, #97aecc 100%)",
          color: "#fff",
          p: 1,
          display: "grid",
        }}
      >
        <Stack direction={"row"}>
          <Typography>{dayjs(props.datum).format("D.MM.YYYY")}</Typography>
        </Stack>
        <Typography sx={{ fontSize: 12, fontStyle: "italic" }}>
          {props.misto}
        </Typography>

        <Stack direction={"row"} sx={{ alignItems: "center" }}>
          <Typography sx={{ color: "darkgray" }}>Volných míst</Typography>

          <Typography
            sx={{
              ml: 1,
              px: 1,
              py: 0.15,
              borderRadius: 1,
              bgcolor: "#dbeafe",
              color: "#1e3a5f",
              fontWeight: "bold",
              minWidth: 28,
              textAlign: "center",
            }}
          >
            {props.pocet}
          </Typography>
        </Stack>

        <Button
          onClick={() => setOpen(true)}
          sx={{ textTransform: "none", m: 0.5 }}
          color="primary"
          variant="contained"
          disabled={!(props.pocet > 0)}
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
              schema={zZadatelPro}
              zobrazitPole={[
                "jmeno",
                "prijmeni",
                "narozeni",
                "ulice",
                "obec1",
                "skupiny",
                "rp",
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
    </Box>
  );
}
