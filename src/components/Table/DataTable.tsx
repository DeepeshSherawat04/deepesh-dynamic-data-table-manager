'use client';

// components/Table/DataTable.tsx
import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  IconButton,
  TextField,
  Tooltip,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Chip,
  TableSortLabel,
  alpha,
  Fade,
  Zoom,
} from '@mui/material';
import {
  Edit,
  Delete,
  Save,
  Cancel,
  CheckCircle,
  ErrorOutline,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import {
  updateRow,
  deleteRow,
  setPage,
  setRowsPerPage,
  setSortConfig,
  toggleRowEditing,
  clearAllEditing,
} from '@/redux/slices/tableSlice';
import { TableRow as TableRowType } from '@/types';
import { validateEmail, validateAge } from '@/utils/csvUtils';

export default function DataTable() {
  const dispatch = useDispatch();
  const {
    rows,
    editingRows,
    searchQuery,
    page,
    rowsPerPage,
    sortConfig,
  } = useSelector((state: RootState) => state.table);
  const columns = useSelector((state: RootState) => state.columns.columns);

  const [editedData, setEditedData] = useState<Record<string, TableRowType>>({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const visibleColumns = columns.filter((col) => col.visible);

  // Filter and sort logic
  const filteredAndSortedRows = useMemo(() => {
    let filtered = rows;

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = rows.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(query)
        )
      );
    }

    // Apply sorting
    if (sortConfig.key && sortConfig.direction) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = a[sortConfig.key!];
        const bVal = b[sortConfig.key!];

        if (aVal === undefined || bVal === undefined) return 0;

        let comparison = 0;
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          comparison = aVal - bVal;
        } else {
          comparison = String(aVal).localeCompare(String(bVal));
        }

        return sortConfig.direction === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  }, [rows, searchQuery, sortConfig]);

  const paginatedRows = filteredAndSortedRows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleSort = (columnId: string) => {
    const column = columns.find((col) => col.id === columnId);
    if (!column?.sortable) return;

    let newDirection: 'asc' | 'desc' | null = 'asc';

    if (sortConfig.key === columnId) {
      if (sortConfig.direction === 'asc') {
        newDirection = 'desc';
      } else if (sortConfig.direction === 'desc') {
        newDirection = null;
      }
    }

    dispatch(
      setSortConfig({
        key: newDirection ? columnId : null,
        direction: newDirection,
      })
    );
  };

  const handleEdit = (rowId: string) => {
    const row = rows.find((r) => r.id === rowId);
    if (row) {
      setEditedData((prev) => ({ ...prev, [rowId]: { ...row } }));
      dispatch(toggleRowEditing(rowId));
    }
  };

  const handleFieldChange = (rowId: string, field: string, value: any) => {
    setEditedData((prev) => ({
      ...prev,
      [rowId]: {
        ...prev[rowId],
        [field]: value,
      },
    }));

    // Clear validation error for this field
    const errorKey = `${rowId}-${field}`;
    if (validationErrors[errorKey]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  const validateRow = (rowId: string, data: TableRowType): boolean => {
    const errors: Record<string, string> = {};
    let isValid = true;

    if (!data.name || data.name.trim() === '') {
      errors[`${rowId}-name`] = 'Name is required';
      isValid = false;
    }

    if (!data.email || !validateEmail(data.email)) {
      errors[`${rowId}-email`] = 'Valid email required';
      isValid = false;
    }

    if (!validateAge(data.age)) {
      errors[`${rowId}-age`] = 'Valid age required';
      isValid = false;
    }

    if (!data.role || data.role.trim() === '') {
      errors[`${rowId}-role`] = 'Role is required';
      isValid = false;
    }

    setValidationErrors((prev) => ({ ...prev, ...errors }));
    return isValid;
  };

  const handleSave = (rowId: string) => {
    const data = editedData[rowId];
    if (data && validateRow(rowId, data)) {
      dispatch(updateRow(data));
      dispatch(toggleRowEditing(rowId));
      setEditedData((prev) => {
        const newData = { ...prev };
        delete newData[rowId];
        return newData;
      });
    }
  };

  const handleCancel = (rowId: string) => {
    dispatch(toggleRowEditing(rowId));
    setEditedData((prev) => {
      const newData = { ...prev };
      delete newData[rowId];
      return newData;
    });
    // Clear validation errors for this row
    setValidationErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(newErrors).forEach((key) => {
        if (key.startsWith(`${rowId}-`)) {
          delete newErrors[key];
        }
      });
      return newErrors;
    });
  };

  const handleDeleteClick = (rowId: string) => {
    setRowToDelete(rowId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (rowToDelete) {
      dispatch(deleteRow(rowToDelete));
      setDeleteDialogOpen(false);
      setRowToDelete(null);
    }
  };

  const isEditing = (rowId: string) => editingRows.includes(rowId);

  // Get role color
  const getRoleColor = (role: string) => {
    const roleColors: Record<string, string> = {
      'Developer': '#2196F3',
      'Designer': '#9C27B0',
      'Manager': '#FF9800',
      'Product Manager': '#4CAF50',
    };
    return roleColors[role] || '#757575';
  };

  return (
    <>
      <TableContainer 
        component={Paper} 
        sx={{ 
          maxHeight: 600,
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          '&::-webkit-scrollbar': {
            width: '8px',
            height: '8px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.05),
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.3),
            borderRadius: '4px',
            '&:hover': {
              backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.5),
            },
          },
        }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell 
                  key={column.id} 
                  sx={{ 
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.08),
                    color: 'primary.main',
                    borderBottom: 2,
                    borderColor: 'primary.main',
                  }}
                >
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortConfig.key === column.id}
                      direction={
                        sortConfig.key === column.id
                          ? sortConfig.direction || 'asc'
                          : 'asc'
                      }
                      onClick={() => handleSort(column.id)}
                      sx={{
                        '&.Mui-active': {
                          color: 'primary.main',
                          fontWeight: 700,
                        },
                        '&:hover': {
                          color: 'primary.dark',
                        },
                      }}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
              <TableCell 
                align="center" 
                sx={{ 
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                  borderBottom: 2,
                  borderColor: 'primary.main',
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={visibleColumns.length + 1}
                  align="center"
                  sx={{ py: 8 }}
                >
                  <Box sx={{ 
                    color: 'text.secondary',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                  }}>
                    <ErrorOutline sx={{ fontSize: 48, opacity: 0.3 }} />
                    <Box sx={{ fontSize: '1.1rem', fontWeight: 500 }}>
                      {searchQuery
                        ? 'No records found matching your search'
                        : 'No data available. Import a CSV to get started.'}
                    </Box>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              paginatedRows.map((row, index) => {
                const editing = isEditing(row.id);
                const data = editing ? editedData[row.id] : row;

                return (
                  <Fade in key={row.id} timeout={300} style={{ transitionDelay: `${index * 50}ms` }}>
                    <TableRow
                      hover={!editing}
                      sx={{
                        backgroundColor: editing
                          ? (theme) => alpha(theme.palette.primary.main, 0.05)
                          : 'transparent',
                        transition: 'all 0.3s ease',
                        '&:hover': !editing ? {
                          backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.02),
                          transform: 'translateY(-1px)',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        } : {},
                        borderLeft: editing ? 3 : 0,
                        borderColor: 'primary.main',
                      }}
                    >
                      {visibleColumns.map((column) => {
                        const errorKey = `${row.id}-${column.id}`;
                        const hasError = !!validationErrors[errorKey];

                        return (
                          <TableCell 
                            key={column.id}
                            sx={{ 
                              py: 2,
                              fontSize: '0.9rem',
                            }}
                          >
                            {editing && column.editable ? (
                              <TextField
                                size="small"
                                fullWidth
                                type={column.type === 'number' ? 'number' : 'text'}
                                value={data?.[column.id] ?? ''}
                                onChange={(e) =>
                                  handleFieldChange(
                                    row.id,
                                    column.id,
                                    column.type === 'number'
                                      ? Number(e.target.value)
                                      : e.target.value
                                  )
                                }
                                error={hasError}
                                helperText={
                                  hasError ? validationErrors[errorKey] : ''
                                }
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    borderRadius: 1.5,
                                    '&.Mui-focused fieldset': {
                                      borderWidth: 2,
                                    },
                                  },
                                }}
                              />
                            ) : (
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {column.id === 'role' ? (
                                  <Chip
                                    label={row[column.id] ?? '-'}
                                    size="small"
                                    sx={{
                                      backgroundColor: alpha(getRoleColor(String(row[column.id])), 0.1),
                                      color: getRoleColor(String(row[column.id])),
                                      fontWeight: 600,
                                      borderRadius: 1,
                                      fontSize: '0.8rem',
                                    }}
                                  />
                                ) : column.id === 'email' ? (
                                  <Box sx={{ 
                                    color: 'text.secondary',
                                    fontSize: '0.85rem',
                                  }}>
                                    {row[column.id] ?? '-'}
                                  </Box>
                                ) : (
                                  <span style={{ fontWeight: column.id === 'name' ? 600 : 400 }}>
                                    {row[column.id] ?? '-'}
                                  </span>
                                )}
                              </Box>
                            )}
                          </TableCell>
                        );
                      })}
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                          {editing ? (
                            <>
                              <Zoom in>
                                <Tooltip title="Save Changes" arrow>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleSave(row.id)}
                                    sx={{
                                      color: 'success.main',
                                      backgroundColor: (theme) => alpha(theme.palette.success.main, 0.1),
                                      '&:hover': {
                                        backgroundColor: (theme) => alpha(theme.palette.success.main, 0.2),
                                        transform: 'scale(1.1)',
                                      },
                                      transition: 'all 0.2s',
                                    }}
                                  >
                                    <CheckCircle fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </Zoom>
                              <Zoom in style={{ transitionDelay: '50ms' }}>
                                <Tooltip title="Cancel" arrow>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleCancel(row.id)}
                                    sx={{
                                      color: 'error.main',
                                      backgroundColor: (theme) => alpha(theme.palette.error.main, 0.1),
                                      '&:hover': {
                                        backgroundColor: (theme) => alpha(theme.palette.error.main, 0.2),
                                        transform: 'scale(1.1)',
                                      },
                                      transition: 'all 0.2s',
                                    }}
                                  >
                                    <Cancel fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </Zoom>
                            </>
                          ) : (
                            <>
                              <Tooltip title="Edit Row" arrow>
                                <IconButton
                                  size="small"
                                  onClick={() => handleEdit(row.id)}
                                  sx={{
                                    color: 'primary.main',
                                    backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.08),
                                    '&:hover': {
                                      backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.15),
                                      transform: 'scale(1.1)',
                                    },
                                    transition: 'all 0.2s',
                                  }}
                                >
                                  <Edit fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete Row" arrow>
                                <IconButton
                                  size="small"
                                  onClick={() => handleDeleteClick(row.id)}
                                  sx={{
                                    color: 'error.main',
                                    backgroundColor: (theme) => alpha(theme.palette.error.main, 0.08),
                                    '&:hover': {
                                      backgroundColor: (theme) => alpha(theme.palette.error.main, 0.15),
                                      transform: 'scale(1.1)',
                                    },
                                    transition: 'all 0.2s',
                                  }}
                                >
                                  <Delete fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </>
                          )}
                        </Box>
                      </TableCell>
                    </TableRow>
                  </Fade>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredAndSortedRows.length}
        page={page}
        onPageChange={(_, newPage) => dispatch(setPage(newPage))}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) =>
          dispatch(setRowsPerPage(parseInt(e.target.value, 10)))
        }
        rowsPerPageOptions={[5, 10, 25, 50]}
        sx={{
          borderTop: 1,
          borderColor: 'divider',
          backgroundColor: (theme) => alpha(theme.palette.background.paper, 0.8),
          '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            fontWeight: 500,
          },
          '& .MuiTablePagination-actions button': {
            borderRadius: 1,
            '&:hover': {
              backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.1),
            },
          },
        }}
      />

      <Dialog 
        open={deleteDialogOpen} 
        onClose={() => setDeleteDialogOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: 2,
            minWidth: 400,
          }
        }}
      >
        <DialogTitle sx={{ 
          fontWeight: 700,
          fontSize: '1.3rem',
          color: 'error.main',
        }}>
          ⚠️ Confirm Delete
        </DialogTitle>
        <DialogContent>
          <Box sx={{ py: 1, fontSize: '1rem', color: 'text.secondary' }}>
            Are you sure you want to delete this record? This action cannot be undone.
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button 
            onClick={() => setDeleteDialogOpen(false)}
            variant="outlined"
            sx={{ 
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Cancel
          </Button>
          <Button 
            onClick={confirmDelete} 
            color="error" 
            variant="contained"
            sx={{ 
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 600,
              boxShadow: 2,
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}