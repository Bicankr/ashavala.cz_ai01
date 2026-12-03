import {
  AssignmentOutlined,
  DirectionsCarOutlined,
  GroupsRounded,
  HelpOutlined,
  LocalPhoneOutlined,
  SchoolOutlined,
  SellOutlined,
} from "@mui/icons-material";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
} from "@mui/material";
import { useId, useState } from "react";

const links = [
  { label: "O nás", href: "#onas", Icon: GroupsRounded },
  { label: "Ceník", href: "#cenik", Icon: SellOutlined },
  { label: "Přihláška", href: "#prihlaska", Icon: AssignmentOutlined },
  { label: "Vozidla", href: "#vozidla", Icon: DirectionsCarOutlined },
  { label: "Školení", href: "#prihlaskaskoleni", Icon: SchoolOutlined },
  { label: "Časté dotazy", href: "#castedotazy", Icon: HelpOutlined },
  { label: "Kontakt", href: "#kontakt", Icon: LocalPhoneOutlined },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const close = () => setOpen(false);

  return (
    <>
      <IconButton
        aria-label="Otevřít navigaci"
        aria-expanded={open}
        aria-controls={open ? drawerId : undefined}
        onClick={() => setOpen(true)}
        sx={{ display: { xs: "inline-flex", md: "none" }, p: 1.5 }}
      >
        <MenuRounded />
      </IconButton>

      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        slotProps={{
          paper: {
            id: drawerId,
            "aria-label": "Hlavní navigace",
            sx: {
              width: "min(88vw, 360px)",
              boxSizing: "border-box",
              p: 2,
              pb: "calc(16px + env(safe-area-inset-bottom))",
              borderRadius: "24px 0 0 24px",
            },
          },
        }}
      >
        <Stack direction="row">
          <IconButton
            aria-label="Zavřít navigaci"
            onClick={close}
            sx={{ p: 1.5 }}
          >
            <CloseRounded />
          </IconButton>
        </Stack>

        <Box component="nav" aria-label="Hlavní odkazy" sx={{ mt: 2 }}>
          <List disablePadding sx={{ display: "grid", gap: 1 }}>
            {links.map(({ label, href, Icon }) => (
              <ListItem key={href} disablePadding>
                <ListItemButton
                  component="a"
                  href={href}
                  onClick={close}
                  selected={false}
                  aria-current={undefined}
                  sx={{
                    minHeight: 60,
                    gap: 1.5,
                    borderRadius: 3,
                    bgcolor: "action.hover",
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      placeItems: "center",
                      width: 36,
                      height: 36,
                      borderRadius: 2,
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    }}
                  >
                    <Icon fontSize="small" />
                  </Box>
                  <ListItemText primary={label} />
                  <ArrowForwardRounded
                    fontSize="small"
                    sx={{ color: "text.secondary" }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
