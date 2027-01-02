import { Fragment } from 'react';
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxValue, useComboboxAnchor } from '../src/components/ui/combobox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../src/components/ui/dialog';
import { Button } from '../src/components/ui/button';

export default { title: 'Components/Combobox', component: Combobox };

const vendors = ['Acme Supplies', 'Blue Harbor Logistics', 'Cobalt Systems', 'Delta Print Co', 'Evergreen Facilities', 'Foundry Analytics', 'Granite Travel', 'Helio Energy', 'Indigo Catering'];
const width = { maxWidth: 320 };

const list = (
  <ComboboxContent>
    <ComboboxEmpty>No vendor found. Check the spelling.</ComboboxEmpty>
    <ComboboxList>{(item) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList>
  </ComboboxContent>
);
const field = (props, root) => (
  <div className="flex flex-col gap-inline-gap" style={width}>
    <label htmlFor={props.id} className="type-label">Vendor</label>
    <Combobox items={vendors} {...root}>
      <ComboboxInput placeholder="Search vendors" {...props} />
      {list}
    </Combobox>
  </div>
);
export const Single = () => field({ id: 'vendor' });
export const Clearable = () => field({ id: 'vendor-clear', showClear: true }, { defaultValue: 'Cobalt Systems' });
export const Invalid = () => field({ id: 'vendor-invalid', 'aria-invalid': true });
export const Disabled = () => field({ id: 'vendor-disabled', disabled: true }, { defaultValue: 'Helio Energy' });
export const Multiple = () => {
  const anchor = useComboboxAnchor();
  return (
    <div className="flex flex-col gap-inline-gap" style={width}>
      <label htmlFor="vendors" className="type-label">Vendors to match</label>
      <Combobox multiple items={vendors} defaultValue={['Acme Supplies', 'Cobalt Systems']}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values) => (
              <Fragment>
                {values.map((v) => <ComboboxChip key={v}>{v}</ComboboxChip>)}
                <ComboboxChipsInput id="vendors" placeholder="Add vendor" />
              </Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No vendor found. Check the spelling.</ComboboxEmpty>
          <ComboboxList>{(item) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
};
export const InDialog = () => (
  <Dialog>
    <DialogTrigger asChild><Button variant="outline">Assign vendor</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Assign vendor</DialogTitle>
        <DialogDescription>Used for this run only.</DialogDescription>
      </DialogHeader>
      {field({ id: 'vendor-dialog' })}
    </DialogContent>
  </Dialog>
);
