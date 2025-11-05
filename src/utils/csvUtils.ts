// utils/csvUtils.ts
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { TableRow, Column, ImportError } from '@/types';

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validateAge = (age: any): boolean => {
  const numAge = Number(age);
  return !isNaN(numAge) && numAge > 0 && numAge < 150;
};

export const validateCSVHeaders = (headers: string[]): boolean => {
  if (!Array.isArray(headers) || headers.length === 0) {
    return false;
  }

  const requiredColumns = ['name', 'email', 'age', 'role'];
  
  // Normalize headers (trim whitespace and convert to lowercase)
  const normalizedHeaders = headers.map(h => h?.toString().trim().toLowerCase());
  
  // Check if all required columns are present
  return requiredColumns.every(col => normalizedHeaders.includes(col));
};

export const parseCSV = (
  file: File,
  onSuccess: (data: TableRow[]) => void,
  onError: (errors: ImportError[]) => void
) => {
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      const errors: ImportError[] = [];
      const rows: TableRow[] = [];

      results.data.forEach((row: any, index: number) => {
        const rowErrors: ImportError[] = [];

        // Validate required fields
        if (!row.name || row.name.trim() === '') {
          rowErrors.push({
            row: index + 2,
            field: 'name',
            message: 'Name is required',
          });
        }

        if (!row.email || !validateEmail(row.email)) {
          rowErrors.push({
            row: index + 2,
            field: 'email',
            message: 'Valid email is required',
          });
        }

        if (!row.age || !validateAge(row.age)) {
          rowErrors.push({
            row: index + 2,
            field: 'age',
            message: 'Valid age (1-149) is required',
          });
        }

        if (!row.role || row.role.trim() === '') {
          rowErrors.push({
            row: index + 2,
            field: 'role',
            message: 'Role is required',
          });
        }

        if (rowErrors.length > 0) {
          errors.push(...rowErrors);
        } else {
          rows.push({
            id: `imported-${Date.now()}-${index}`,
            name: row.name.trim(),
            email: row.email.trim(),
            age: Number(row.age),
            role: row.role.trim(),
            department: row.department?.trim() || undefined,
            location: row.location?.trim() || undefined,
            ...Object.keys(row).reduce((acc, key) => {
              if (!['name', 'email', 'age', 'role', 'department', 'location'].includes(key)) {
                acc[key] = row[key];
              }
              return acc;
            }, {} as Record<string, any>),
          });
        }
      });

      if (errors.length > 0) {
        onError(errors);
      } else {
        onSuccess(rows);
      }
    },
    error: () => {
      onError([
        {
          row: 0,
          field: 'file',
          message: 'Failed to parse CSV file. Please check the file format.',
        },
      ]);
    },
  });
};

export const exportToCSV = (rows: TableRow[], columns: Column[], filename: string = 'table-export.csv') => {
  const visibleColumns = columns.filter((col) => col.visible);
  
  const csvData = rows.map((row) => {
    const csvRow: Record<string, any> = {};
    visibleColumns.forEach((col) => {
      csvRow[col.label] = row[col.id] !== undefined ? row[col.id] : '';
    });
    return csvRow;
  });

  const csv = Papa.unparse(csvData);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};

export const downloadSampleCSV = () => {
  const sampleData = [
    {
      name: 'John Doe',
      email: 'john@example.com',
      age: 28,
      role: 'Developer',
      department: 'Engineering',
      location: 'New York',
    },
    {
      name: 'Jane Smith',
      email: 'jane@example.com',
      age: 34,
      role: 'Designer',
      department: 'Design',
      location: 'San Francisco',
    },
  ];

  const csv = Papa.unparse(sampleData);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, 'sample-data.csv');
};