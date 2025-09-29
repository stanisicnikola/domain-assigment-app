import { IconButton, TableCell, TableRow } from "@mui/material";
import { Delete, OpenInNew } from "@mui/icons-material";
import type { Domain } from "../../types/domain";

interface DomainRowProps {
  domain: Domain;
  onDelete: (domain: Domain) => void;
}

function DomainTableRow({ domain, onDelete }: DomainRowProps) {
  const handleRedirect = (domain: string) => {
    window.open(`https://${domain}`, "_blank");
  };

  return (
    <TableRow hover>
      <TableCell>{domain.domain}</TableCell>
      <TableCell>
        {new Date(domain.created_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </TableCell>
      <TableCell align="right">
        <IconButton
          size="small"
          onClick={() => handleRedirect(domain.domain)}
          title="Open domain"
        >
          <OpenInNew />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => onDelete(domain)}
          title="Delete domain"
          color="error"
        >
          <Delete />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}

export default DomainTableRow;
