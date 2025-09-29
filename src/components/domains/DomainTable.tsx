import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import type { Domain } from "../../types/domain";
import DomainTableRow from "./DomainTableRow";
import DomainTableHeader from "./DomainTableHeader";

interface DomainTableProps {
  domains: Domain[];
  onDelete: (domain: Domain) => void;
}

function DomainTable({ domains, onDelete }: DomainTableProps) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <DomainTableHeader />
        <TableBody>
          {domains?.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} align="center">
                <Typography variant="body2" color="text.secondary">
                  No domains found
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            domains?.map((domain) => (
              <DomainTableRow
                key={domain.id}
                onDelete={onDelete}
                domain={domain}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default DomainTable;
