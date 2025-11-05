// redux/slices/columnSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Column, ColumnState } from '@/types';

const initialState: ColumnState = {
  columns: [
    { id: 'name', label: 'Name', visible: true, sortable: true, editable: true, type: 'string' },
    { id: 'email', label: 'Email', visible: true, sortable: true, editable: true, type: 'email' },
    { id: 'age', label: 'Age', visible: true, sortable: true, editable: true, type: 'number' },
    { id: 'role', label: 'Role', visible: true, sortable: true, editable: true, type: 'string' },
    { id: 'department', label: 'Department', visible: false, sortable: true, editable: true, type: 'string' },
    { id: 'location', label: 'Location', visible: false, sortable: true, editable: true, type: 'string' },
  ],
  availableFields: ['department', 'location', 'salary', 'phone', 'startDate'],
};

const columnSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find((col) => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },
    addColumn: (state, action: PayloadAction<Column>) => {
      const exists = state.columns.find((col) => col.id === action.payload.id);
      if (!exists) {
        state.columns.push(action.payload);
        state.availableFields = state.availableFields.filter(
          (field) => field !== action.payload.id
        );
      }
    },
    removeColumn: (state, action: PayloadAction<string>) => {
      const column = state.columns.find((col) => col.id === action.payload);
      if (column && !['name', 'email', 'age', 'role'].includes(column.id)) {
        state.columns = state.columns.filter((col) => col.id !== action.payload);
        state.availableFields.push(action.payload);
      }
    },
    reorderColumns: (state, action: PayloadAction<Column[]>) => {
      state.columns = action.payload;
    },
  },
});

export const {
  toggleColumnVisibility,
  addColumn,
  removeColumn,
  reorderColumns,
} = columnSlice.actions;

export default columnSlice.reducer;