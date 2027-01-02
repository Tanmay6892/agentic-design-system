import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../src/components/ui/pagination';

export default { title: 'Components/Pagination', component: Pagination };

export const FirstPage = () => (
  <Pagination>
    <PaginationContent>
      <PaginationItem><PaginationPrevious disabled /></PaginationItem>
      <PaginationItem><PaginationLink href="#1" isActive aria-label="Page 1">1</PaginationLink></PaginationItem>
      <PaginationItem><PaginationLink href="#2" aria-label="Page 2">2</PaginationLink></PaginationItem>
      <PaginationItem><PaginationEllipsis /></PaginationItem>
      <PaginationItem><PaginationLink href="#12" aria-label="Page 12">12</PaginationLink></PaginationItem>
      <PaginationItem><PaginationNext href="#2" /></PaginationItem>
    </PaginationContent>
  </Pagination>
);
