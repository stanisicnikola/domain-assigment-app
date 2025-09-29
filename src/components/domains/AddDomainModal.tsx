import { useState } from "react";
import { z } from "zod";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  CircularProgress,
} from "@mui/material";
import { domainSchema } from "../../schemas/domainSchema";
import { useCreateDomain } from "../../hooks/domains/useCreateDomain";

interface AddDomainModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddDomainModal({ open, onClose }: AddDomainModalProps) {
  const [domain, setDomain] = useState("");
  const [error, setError] = useState("");

  const mutation = useCreateDomain({
    onSuccess: onClose,
  });

  const handleSubmit = () => {
    try {
      domainSchema.parse(domain);
      setError("");
      mutation.mutate(domain);
      setDomain("");
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.issues[0].message);
      }
    }
  };

  const handleClose = () => {
    if (!mutation.isPending) {
      setDomain("");
      setError("");
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add New Domain</DialogTitle>
      <DialogContent>
        <Box sx={{ pt: 2 }}>
          <TextField
            fullWidth
            label="Domain"
            placeholder="example.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            error={!!error}
            helperText={error}
            autoFocus
            disabled={mutation.isPending}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={mutation.isPending}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? <CircularProgress size={24} /> : "Add Domain"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
