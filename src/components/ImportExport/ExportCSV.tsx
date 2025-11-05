// components/ImportExport/ExportCSV.tsx
'use client';

import { Button, alpha } from '@mui/material';
import { FileDownload } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

export default function ExportCSV() {
  const { rows } = useSelector((state: RootState) => state.table);
  const columns = useSelector((state: RootState) => state.columns.columns);

  const handleExport = () => {
    const visibleColumns = columns.filter((col) => col.visible);
    
    // Create CSV header
    const headers = visibleColumns.map((col) => col.label).join(',');
    
    // Create CSV rows
    const csvRows = rows.map((row) =>
      visibleColumns
        .map((col) => {
          const value = row[col.id];
          // Escape values containing commas or quotes
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value ?? '';
        })
        .join(',')
    );

    // Combine header and rows
    const csv = [headers, ...csvRows].join('\n');

    // Create blob and download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `table-export-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button
      variant="outlined"
      startIcon={<FileDownload />}
      onClick={handleExport}
      disabled={rows.length === 0}
      sx={{
        borderRadius: 1.5,
        textTransform: 'none',
        fontWeight: 600,
        borderWidth: 2,
        px: 2.5,
        color: 'success.main',
        borderColor: 'success.main',
        '&:hover': {
          borderWidth: 2,
          borderColor: 'success.dark',
          backgroundColor: (theme) => alpha(theme.palette.success.main, 0.05),
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        },
        '&:disabled': {
          borderWidth: 2,
        },
        transition: 'all 0.2s',
      }}
    >
      Export CSV
    </Button>
  );
}