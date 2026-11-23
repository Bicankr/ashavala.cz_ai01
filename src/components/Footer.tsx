import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

function Copyright() {
  return (
    <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
      {"Copyright © "}
      <Link
        href="https://ashavala.cz/"
        sx={{
          color: "text.secondary",
        }}
      >
        Autoškola Havala
      </Link>{" "}
      {new Date().getFullYear()}
    </Typography>
  );
}

export default async function Footer() {
  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: { xs: 4, sm: 8 },
        py: { xs: 8, sm: 10 },
        textAlign: { sm: "center", md: "left" },
      }}
    >
      {/* <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          width: "100%",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Product
          </Typography>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Features
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Testimonials
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Highlights
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Pricing
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            FAQs
          </Link>
        </Box>
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Company
          </Typography>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            About us
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Careers
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Press
          </Link>
        </Box>
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Legal
          </Typography>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Terms
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Privacy
          </Link>
          <Link
            variant="body2"
            href="#"
            sx={{
              color: "text.secondary",
            }}
          >
            Contact
          </Link>
        </Box>
      </Box> */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          pt: { xs: 4, sm: 8 },
          width: "100%",
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <div>
          <Copyright />
        </div>
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ justifyContent: "left", color: "text.secondary" }}
        >
          {/* <IconButton
            color="inherit"
            size="small"
            href="https://github.com/mui"
            aria-label="GitHub"
            sx={{ alignSelf: "center" }}
          >
            <GitHubIcon />
          </IconButton>
          <IconButton
            color="inherit"
            size="small"
            href="https://x.com/MaterialUI"
            aria-label="X"
            sx={{ alignSelf: "center" }}
          >
            <TwitterIcon />
          </IconButton>
          <IconButton
            color="inherit"
            size="small"
            href="https://www.linkedin.com/company/mui/"
            aria-label="LinkedIn"
            sx={{ alignSelf: "center" }}
          >
            <LinkedInIcon />
          </IconButton> */}
        </Stack>
      </Box>
    </Container>
  );
}
