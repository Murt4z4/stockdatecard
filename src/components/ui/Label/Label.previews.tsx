import React from 'react';
import type { ComponentPreviewModule } from '../previewTypes';
import { ComponentPreview } from './ComponentPreview';

export const labelPreviews: ComponentPreviewModule = {
  componentName: 'Label',
  description: 'Migrated component.',
  importPath: 'components/Label',
  previews: [
  {
    id: 'label-default',
    name: 'Default',
    render: () => <ComponentPreview />
  }]

};

export default labelPreviews;