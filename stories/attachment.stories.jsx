import { FileText, X } from 'lucide-react';
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle, AttachmentTrigger } from '../src/components/ui/attachment';

export default { title: 'Components/Attachment', component: Attachment };

const File = ({ name, note, ...props }) => (
  <Attachment {...props}>
    <AttachmentMedia><FileText aria-hidden="true" /></AttachmentMedia>
    <AttachmentContent>
      <AttachmentTitle>{name}</AttachmentTitle>
      <AttachmentDescription>{note}</AttachmentDescription>
    </AttachmentContent>
    <AttachmentActions><AttachmentAction aria-label={`Remove ${name}`}><X aria-hidden="true" /></AttachmentAction></AttachmentActions>
  </Attachment>
);

export const States = () => (
  <AttachmentGroup>
    <File state="idle" name="April.xlsx" note="Ready to upload" />
    <File state="uploading" name="March.xlsx" note="Uploading, 40%" />
    <File state="processing" name="Bank export.csv" note="Agent is reading" />
    <File state="error" name="Scan.pdf" note="Upload failed" />
    <File name="Invoices.xlsx" note="240 rows" />
  </AttachmentGroup>
);

export const Sizes = () => (
  <AttachmentGroup>
    <File size="sm" name="Small.csv" note="2 KB" />
    <File size="xs" name="Inline.csv" note="2 KB" />
    <File orientation="vertical" name="quarterly_reconciliation_final_2027.xlsx" note="1 MB" />
    <Attachment>
      <AttachmentMedia><FileText aria-hidden="true" /></AttachmentMedia>
      <AttachmentContent><AttachmentTitle>Policy.pdf</AttachmentTitle><AttachmentDescription>Opens a preview</AttachmentDescription></AttachmentContent>
      <AttachmentTrigger aria-label="Open Policy.pdf" />
    </Attachment>
  </AttachmentGroup>
);
