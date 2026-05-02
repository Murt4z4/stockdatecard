import React from 'react';
import type { ComponentPreviewModule } from '../previewTypes';
import { ComponentPreview } from './ComponentPreview';

export const avatarPreviews: ComponentPreviewModule = {
  componentName: 'Avatar',
  description: 'Migrated component.',
  importPath: 'components/Avatar',
  previews: [
  {
    id: 'avatar-default',
    name: 'Default',
    render: () => <ComponentPreview />
  }]

};

export default avatarPreviews;