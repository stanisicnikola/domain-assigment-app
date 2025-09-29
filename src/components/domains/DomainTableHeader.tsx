import { TableCell, TableHead, TableRow } from "@mui/material";

function DomainTableHeader() {
  return (
    <TableHead>
      <TableRow>
        <TableCell>Domain</TableCell>
        <TableCell>Created At</TableCell>
        <TableCell align="right">Actions</TableCell>
      </TableRow>
    </TableHead>
  );
}

export default DomainTableHeader;
