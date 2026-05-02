import React from 'react';
import type { ComponentPreviewModule } from '../previewTypes';
import { ComponentPreview } from './ComponentPreview';

export const selectPreviews: ComponentPreviewModule = {
  componentName: 'Select',
  description: 'Migrated component.',
  importPath: 'components/Select',
  previews: [
  {
    id: 'select-default',
    name: 'Default',
    render: () => <ComponentPreview />
  }]

};

export default selectPreviews;