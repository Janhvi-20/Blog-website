'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import dynamic from 'next/dynamic';

const CKEditorWrapper = dynamic(
  () =>
    import('@ckeditor/ckeditor5-react').then(({ CKEditor }) => {
      const ClassicEditor = require('@ckeditor/ckeditor5-build-classic');

      return function CKEditorWrapperComponent({ name, value, onChange }) {
        return (
          <CKEditor
            editor={ClassicEditor}
            data={value}
            config={{ placeholder: 'Enter description...' }}
            onChange={(event, editor) => {
              const content = editor.getData();
              onChange(name, content);
            }}
          />
        );
      };
    }),
  {
    ssr: false,
    loading: () => <Typography>Loading editor...</Typography>,
  }
);

export const CommonEditor = ({
  name,
  label = 'Description',
  value,
  onChange,
  error,
  touched,
}) => {
  const hasError = touched && error;

  return (
    <Box sx={{ mt: 2, mb: 1 }}>
      {label && (
        <Typography variant="body2" sx={{ mb: 1 }}>
          {label}
        </Typography>
      )}

      <Box>
        <CKEditorWrapper name={name} value={value} onChange={onChange} />
      </Box>

      {hasError && (
        <Typography
          variant="caption"
          color="error"
          sx={{ mt: 0.5, display: 'block' }}
        >
          {error}
        </Typography>
      )}
    </Box>
  );
};
