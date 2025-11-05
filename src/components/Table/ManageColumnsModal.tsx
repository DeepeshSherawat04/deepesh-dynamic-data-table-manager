'use client';

// components/Table/ManageColumnsModal.tsx
import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormGroup,
  FormControlLabel,
  Checkbox,
  TextField,
  MenuItem,
  Box,
  Typography,
  Chip,
  Divider,
} from '@mui/material';
import { Settings, Add } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import {
  toggleColumnVisibility,
  addColumn,
} from '@/redux/slices/columnSlice';
import { Column } from '@/types';

export default function ManageColumnsModal() {
  const [open, setOpen] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldType, setNewFieldType] = useState<'string' | 'number' | 'email'>('string');
  
  const dispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.columns.columns);

  const handleToggleColumn = (columnId: string) => {
    dispatch(toggleColumnVisibility(columnId));
  };

  const handleAddColumn = () => {
    if (newFieldName.trim() === '') return;

    const columnId = newFieldName.toLowerCase().replace(/\s+/g, '_');
    const exists = columns.find((col) => col.id === columnId);

    if (!exists) {
      const newColumn: Column = {
        id: columnId,
        label: newFieldName.trim(),
        visible: true,
        sortable: true,
        editable: true,
        type: newFieldType,
      };
      dispatch(addColumn(newColumn));
      setNewFieldName('');
      setNewFieldType('string');
    }
  };

  const coreColumns = ['name', 'email', 'age', 'role'];
  const visibleCount = columns.filter((col) => col.visible).length;

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<Settings />}
        onClick={() => setOpen(true)}
      >
        Manage Columns
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Manage Table Columns</DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Visible Columns: {visibleCount} / {columns.length}
            </Typography>
            <FormGroup>
              {columns.map((column) => (
                <FormControlLabel
                  key={column.id}
                  control={
                    <Checkbox
                      checked={column.visible}
                      onChange={() => handleToggleColumn(column.id)}
                      disabled={coreColumns.includes(column.id) && column.visible}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {column.label}
                      {coreColumns.includes(column.id) && (
                        <Chip label="Core" size="small" color="primary" />
                      )}
                    </Box>
                  }
                />
              ))}
            </FormGroup>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Add New Column
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              <TextField
                size="small"
                label="Field Name"
                value={newFieldName}
                onChange={(e) => setNewFieldName(e.target.value)}
                placeholder="e.g., Department"
                sx={{ flex: 1 }}
              />
              <TextField
                select
                size="small"
                label="Type"
                value={newFieldType}
                onChange={(e) => setNewFieldType(e.target.value as any)}
                sx={{ width: 120 }}
              >
                <MenuItem value="string">Text</MenuItem>
                <MenuItem value="number">Number</MenuItem>
                <MenuItem value="email">Email</MenuItem>
              </TextField>
              <Button
                variant="contained"
                onClick={handleAddColumn}
                disabled={!newFieldName.trim()}
                startIcon={<Add />}
              >
                Add
              </Button>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}