import { Box, Container, Typography } from "@mui/material";

const UnauthorizedPage = () => {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          textAlign: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="h1" sx={{ fontWeight: "bold" }}>
          401
        </Typography>
        <Typography variant="h4" gutterBottom>
          Unauthorized
        </Typography>
        <Typography color="text.secondary">
          You need to be authenticated to access this page.
        </Typography>
      </Box>
    </Container>
  );
};

export default UnauthorizedPage;
