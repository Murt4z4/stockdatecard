import React from 'react';
import type { ComponentPreviewModule } from '../previewTypes';
import { ComponentPreview } from './ComponentPreview';

export const sonnerPreviews: ComponentPreviewModule = {
  componentName: 'Sonner',
  description: 'Migrated component.',
  importPath: 'components/Sonner',
  previews: [
  {
    id: 'sonner-default',
    name: 'Default',
    render: () => <ComponentPreview />
  }]

};

export default sonnerPreviews;