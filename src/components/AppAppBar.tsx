"use client";
import { Login } from "@mui/icons-material";
import { Link } from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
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
    <>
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
              <Logo />
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  ml: 1,
                  width: "100%",
                }}
              >
                <Button
                  component={Link}
                  href="#onas"
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  O nás
                </Button>
                <Button
                  component={Link}
                  href="#cenik"
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Ceník
                </Button>

                <Button
                  component={Link}
                  href="#prihlaska"
                  color="info"
                  size="small"
                  sx={{
                    fontSize: "18px",
                  }}
                >
                  Přihláška
                </Button>

                <Button
                  component={Link}
                  href="#vozidla"
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Vozidla
                </Button>

                <Button
                  component={Link}
                  href="#prihlaskaskoleni"
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Školení
                </Button>
                <Button
                  component={Link}
                  href="#castedotazy"
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Časté dotazy
                </Button>

                <Button
                  component={Link}
                  href="#kontakt"
                  sx={{ color: "black", textTransform: "none", mt: "5px" }}
                  size="small"
                >
                  Kontakt
                </Button>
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
                component={Link}
                href="https://ashavala.cz:5000"
                target="_blank"
                startIcon={<Login />}
              >
                Přihlášení
              </Button>
            </Box>
          </StyledToolbar>
        </Container>
      </AppBar>
      <StyledToolbar />
    </>
  );
}
