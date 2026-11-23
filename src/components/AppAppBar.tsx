"use client";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";

import { Link } from "@mui/material";
import * as React from "react";
import { Logo } from "./Logo";
import MobileMenu from "./MobileMenu";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexShrink: 0,
  backgroundColor: "none",
  height: "80px",
}));

export default function AppAppBar() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <AppBar
      sx={{
        width: "100%",
        backgroundColor: "transparent",
        background: "linear-gradient(180deg, #ebf0f7 0%, #c7cfdb 100%)",
      }}
    >
      <Container
        sx={{
          width: "100%",
        }}
      >
        <StyledToolbar variant="dense" disableGutters>
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              alignItems: "center",
              px: 0,
              width: "100%",
            }}
          >
            <Box sx={{ mt: "5px" }}>
              <Logo />
            </Box>
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                ml: 1,
                width: "100%",
              }}
            >
              <Link href="#onas">
                <Button
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  O nás
                </Button>
              </Link>
              <Link href="#cenik" sx={{ textDecoration: "none" }}>
                <Button
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Ceník
                </Button>
              </Link>
              <Link href="#prihlaska">
                <Button
                  color="info"
                  size="small"
                  sx={{
                    fontSize: "18px",
                  }}
                >
                  Přihláška
                </Button>
              </Link>
              <Link href="#vozidla">
                <Button
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Vozidla
                </Button>
              </Link>
              <Link href="#hodnoceni">
                <Button
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Hodnocení
                </Button>
              </Link>
              <Link href="#castedotazy">
                <Button
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Časté dotazy
                </Button>
              </Link>
              <Link href="#kontakt">
                <Button
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Kontakt
                </Button>
              </Link>
            </Box>
          </Box>

          <Box sx={{ display: { xs: "flex", md: "none" }, gap: 1 }}>
            <MobileMenu />
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "flex", height: "1px" },
              gap: 1,
              alignItems: "center",
              height: "5px",
            }}
          >
            <Button
              color="info"
              size="small"
              variant="contained"
              sx={{ textTransform: "none" }}
            >
              Přihlášení
            </Button>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}
