import React from 'react';
import type { ComponentPreviewModule } from '../previewTypes';
import { ComponentPreview } from './ComponentPreview';

export const badgePreviews: ComponentPreviewModule = {
  componentName: 'Badge',
  description: 'Migrated component.',
  importPath: 'components/Badge',
  previews: [
  {
    id: 'badge-default',
    name: 'Default',
    render: () => <ComponentPreview />
  }]

};

export default badgePreviews;