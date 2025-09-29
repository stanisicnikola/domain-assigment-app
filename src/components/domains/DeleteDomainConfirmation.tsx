import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";
import type { Domain } from "../../types/domain";

interface DeleteConfirmModalProps {
  open: boolean;
  onClose: (confirmed: boolean) => void;
  domain: Domain | null;
  isPending: boolean;
}

export function DeleteConfirmModal({
  open,
  onClose,
  domain,
  isPending,
}: DeleteConfirmModalProps) {
  return (
    <Dialog open={open} onClose={() => onClose(false)} maxWidth="xs" fullWidth>
      <DialogTitle>Confirm Delete</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete <strong>{domain?.domain}</strong>?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onClose(false)}>Cancel</Button>
        <Button
          onClick={() => onClose(true)}
          variant="contained"
          color="error"
          disabled={isPending}
        >
          {isPending ? <CircularProgress size={24} /> : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
