import { RotateCw } from 'lucide-react';
import { Button } from '../src/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../src/components/ui/tooltip';

export default { title: 'Components/Tooltip', component: Tooltip };

export const OnIconButton = () => (
  <TooltipProvider>
    <div className="p-section-gap">
      <Tooltip>
        <TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Run again"><RotateCw aria-hidden="true" /></Button></TooltipTrigger>
        <TooltipContent>Run again with the same files</TooltipContent>
      </Tooltip>
    </div>
  </TooltipProvider>
);
