import UnauthorizedPage from "./pages/UnauthorizedPage";
import { DomainPage } from "./pages/DomainPage";
import { useAuthStore } from "./store/authStore";
import { Box } from "@mui/material";

function App() {
  const isAuth = useAuthStore((state) => state.isAuthenticated);
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      {isAuth ? <DomainPage /> : <UnauthorizedPage />}
    </Box>
  );
}

export default App;
