import {
  Container,
  Box,
  Typography,
  CircularProgress,
  Alert,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
import { useDomains } from "../hooks/domains/useDomains";
import { useState } from "react";
import DomainTable from "../components/domains/DomainTable";
import { Add, Search } from "@mui/icons-material";
import { AddDomainModal } from "../components/domains/AddDomainModal";
import { DeleteConfirmModal } from "../components/domains/DeleteDomainConfirmation";
import type { Domain } from "../types/domain";
import { useDeleteDomain } from "../hooks/domains/useDeleteDomain";

export function DomainPage() {
  const [search, setSearch] = useState<string>("");
  const [addModalOpen, setAddModalOpen] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);

  const { data: domains, isLoading, error } = useDomains({ search });
  const deleteMutation = useDeleteDomain({
    onSuccess: () => setDeleteModalOpen(false),
  });

  const handleDelete = (domain: Domain) => {
    setSelectedDomain(domain);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = (confirmed: boolean) => {
    if (confirmed && selectedDomain) {
      deleteMutation.mutate(selectedDomain.id);
    } else {
      setDeleteModalOpen(false);
      setSelectedDomain(null);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          List Existing Domains
        </Typography>
      </Box>

      <Box>
        <Box sx={{ mb: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
          <TextField
            placeholder="Search domains..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ flexGrow: 1, minWidth: 200 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setAddModalOpen(true)}
          >
            Add Domain
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            Failed to load domains
          </Alert>
        )}

        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <DomainTable domains={domains || []} onDelete={handleDelete} />
        )}
      </Box>

      <AddDomainModal
        onClose={() => setAddModalOpen(false)}
        open={addModalOpen}
      />

      <DeleteConfirmModal
        open={deleteModalOpen}
        onClose={handleDeleteConfirm}
        domain={selectedDomain}
        isPending={deleteMutation.isPending}
      />
    </Container>
  );
}
