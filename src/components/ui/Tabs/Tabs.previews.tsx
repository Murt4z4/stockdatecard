import React from 'react';
import type { ComponentPreviewModule } from '../previewTypes';
import { ComponentPreview } from './ComponentPreview';

export const tabsPreviews: ComponentPreviewModule = {
  componentName: 'Tabs',
  description: 'Migrated component.',
  importPath: 'components/Tabs',
  previews: [
  {
    id: 'tabs-default',
    name: 'Default',
    render: () => <ComponentPreview />
  }]

};

export default tabsPreviews;