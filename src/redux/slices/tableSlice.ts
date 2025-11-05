// redux/slices/tableSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableRow, SortConfig } from '@/types';

// Update TableState interface to use array instead of Set
interface TableState {
  rows: TableRow[];
  editingRows: string[]; // Changed from Set<string> to string[]
  searchQuery: string;
  page: number;
  rowsPerPage: number;
  sortConfig: SortConfig;
}

const initialState: TableState = {
  rows: [
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      age: 28,
      role: 'Developer',
      department: 'Engineering',
      location: 'New York',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      age: 34,
      role: 'Designer',
      department: 'Design',
      location: 'San Francisco',
    },
    {
      id: '3',
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      age: 45,
      role: 'Manager',
      department: 'Operations',
      location: 'Chicago',
    },
    {
      id: '4',
      name: 'Alice Williams',
      email: 'alice.williams@example.com',
      age: 29,
      role: 'Developer',
      department: 'Engineering',
      location: 'Austin',
    },
    {
      id: '5',
      name: 'Charlie Brown',
      email: 'charlie.brown@example.com',
      age: 38,
      role: 'Product Manager',
      department: 'Product',
      location: 'Seattle',
    },
  ],
  editingRows: [], // Changed from new Set<string>() to []
  searchQuery: '',
  page: 0,
  rowsPerPage: 10,
  sortConfig: { key: null, direction: null },
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows: (state, action: PayloadAction<TableRow[]>) => {
      state.rows = action.payload;
      state.page = 0;
    },
    addRow: (state, action: PayloadAction<TableRow>) => {
      state.rows.push(action.payload);
    },
    updateRow: (state, action: PayloadAction<TableRow>) => {
      const index = state.rows.findIndex((row) => row.id === action.payload.id);
      if (index !== -1) {
        state.rows[index] = action.payload;
      }
      // Remove from editing when updated
      const editingIndex = state.editingRows.indexOf(action.payload.id);
      if (editingIndex > -1) {
        state.editingRows.splice(editingIndex, 1);
      }
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      state.rows = state.rows.filter((row) => row.id !== action.payload);
      // Remove from editing if it was being edited
      const editingIndex = state.editingRows.indexOf(action.payload);
      if (editingIndex > -1) {
        state.editingRows.splice(editingIndex, 1);
      }
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 0;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setRowsPerPage: (state, action: PayloadAction<number>) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },
    setSortConfig: (state, action: PayloadAction<SortConfig>) => {
      state.sortConfig = action.payload;
    },
    toggleRowEditing: (state, action: PayloadAction<string>) => {
      const rowId = action.payload;
      const index = state.editingRows.indexOf(rowId);
      
      if (index > -1) {
        // Row is currently being edited, remove it
        state.editingRows.splice(index, 1);
      } else {
        // Row is not being edited, add it
        state.editingRows.push(rowId);
      }
    },
    clearAllEditing: (state) => {
      state.editingRows = [];
    },
  },
});

export const {
  setRows,
  addRow,
  updateRow,
  deleteRow,
  setSearchQuery,
  setPage,
  setRowsPerPage,
  setSortConfig,
  toggleRowEditing,
  clearAllEditing,
} = tableSlice.actions;

export default tableSlice.reducer;