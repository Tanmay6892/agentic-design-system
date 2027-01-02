import { Badge } from '../src/components/ui/badge';
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '../src/components/ui/table';

export default { title: 'Components/Table', component: Table };

const rows = [['INV-1041', 'Northwind Traders', 'Matched', '1,200.00'], ['INV-1042', 'Contoso', 'Needs review', '860.50'], ['INV-1043', 'Fabrikam', 'Matched', '4,310.00']];

export const Records = () => (
  <Table label="March invoices">
    <TableCaption>Matched against the bank export.</TableCaption>
    <TableHeader>
      <TableRow><TableHead>Invoice</TableHead><TableHead>Supplier</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead></TableRow>
    </TableHeader>
    <TableBody>
      {rows.map(([id, name, status, amount]) => (
        <TableRow key={id} data-state={status === 'Needs review' ? 'selected' : undefined}>
          <TableHead scope="row">{id}</TableHead><TableCell>{name}</TableCell>
          <TableCell><Badge variant={status === 'Matched' ? 'success' : 'warning'}>{status}</Badge></TableCell>
          <TableCell className="text-right tabular-nums">{amount}</TableCell>
        </TableRow>
      ))}
    </TableBody>
    <TableFooter><TableRow><TableCell colSpan={3}>Total</TableCell><TableCell className="text-right tabular-nums">6,370.50</TableCell></TableRow></TableFooter>
  </Table>
);
