// components/ImportExport/ImportCSV.tsx
'use client';

import { useState, useRef } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Box,
  Typography,
  LinearProgress,
  alpha,
  Chip,
} from '@mui/material';
import { FileUpload, CheckCircle, Error } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { setRows } from '@/redux/slices/tableSlice';
import Papa from 'papaparse';
import { TableRow } from '@/types';
import { validateEmail, validateAge, validateCSVHeaders } from '@/utils/csvUtils';

export default function ImportCSV() {
  const dispatch = useDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setError('');
    setSuccess(false);
    setLoading(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        setLoading(false);
        
        if (results.errors.length > 0) {
          setError(`Parse error: ${results.errors[0].message}`);
          return;
        }

        const headers = results.meta.fields || [];
        if (!validateCSVHeaders(headers)) {
          setError('CSV must contain at least: name, email, age, role');
          return;
        }

        const rows: TableRow[] = [];
        const errors: string[] = [];

        results.data.forEach((row: any, index: number) => {
          if (!row.name || !row.email || !row.age || !row.role) {
            errors.push(`Row ${index + 1}: Missing required fields`);
            return;
          }

          if (!validateEmail(row.email)) {
            errors.push(`Row ${index + 1}: Invalid email`);
            return;
          }

          if (!validateAge(row.age)) {
            errors.push(`Row ${index + 1}: Invalid age`);
            return;
          }

          rows.push({
            id: `${Date.now()}-${index}`,
            name: row.name,
            email: row.email,
            age: Number(row.age),
            role: row.role,
            department: row.department || '',
            location: row.location || '',
          });
        });

        if (errors.length > 0) {
          setError(`Found ${errors.length} error(s):\n${errors.slice(0, 5).join('\n')}`);
          return;
        }

        if (rows.length === 0) {
          setError('No valid rows found in CSV');
          return;
        }

        dispatch(setRows(rows));
        setSuccess(true);
        setTimeout(() => {
          setOpen(false);
          setSuccess(false);
          setFileName('');
        }, 2000);
      },
      error: (error) => {
        setLoading(false);
        setError(`File reading error: ${error.message}`);
      },
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <Button
        variant="contained"
        startIcon={<FileUpload />}
        onClick={() => setOpen(true)}
        sx={{
          borderRadius: 1.5,
          textTransform: 'none',
          fontWeight: 600,
          px: 2.5,
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
          },
          transition: 'all 0.2s',
        }}
      >
        Import CSV
      </Button>

      <Dialog 
        open={open} 
        onClose={() => !loading && setOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
          }
        }}
      >
        <DialogTitle sx={{ 
          fontWeight: 700,
          fontSize: '1.5rem',
          pb: 1,
        }}>
          📥 Import CSV File
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Upload a CSV file with the following columns:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              {['name', 'email', 'age', 'role'].map((col) => (
                <Chip
                  key={col}
                  label={col}
                  size="small"
                  sx={{
                    fontWeight: 600,
                    backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.1),
                    color: 'primary.main',
                  }}
                />
              ))}
            </Box>
            <Typography variant="caption" color="text.secondary">
              Optional: department, location
            </Typography>
          </Box>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
            id="csv-upload"
          />
          <label htmlFor="csv-upload">
            <Button
              variant="outlined"
              component="span"
              fullWidth
              startIcon={<FileUpload />}
              disabled={loading}
              sx={{
                py: 3,
                borderRadius: 2,
                borderWidth: 2,
                borderStyle: 'dashed',
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '1rem',
                '&:hover': {
                  borderWidth: 2,
                  backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.05),
                },
              }}
            >
              {fileName || 'Choose CSV File'}
            </Button>
          </label>

          {loading && (
            <Box sx={{ mt: 2 }}>
              <LinearProgress />
              <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                Processing file...
              </Typography>
            </Box>
          )}

          {error && (
            <Alert 
              severity="error" 
              sx={{ mt: 2, borderRadius: 1.5 }}
              icon={<Error />}
            >
              {error}
            </Alert>
          )}

          {success && (
            <Alert 
              severity="success" 
              sx={{ mt: 2, borderRadius: 1.5 }}
              icon={<CheckCircle />}
            >
              CSV imported successfully! 🎉
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button 
            onClick={() => setOpen(false)} 
            disabled={loading}
            sx={{
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}