// types/index.ts

export interface TableRow {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  department?: string;
  location?: string;
  [key: string]: string | number | undefined;
}

export interface Column {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
  editable: boolean;
  type: 'string' | 'number' | 'email';
}

export type SortOrder = 'asc' | 'desc' | null;

export interface SortConfig {
  key: string | null;
  direction: SortOrder;
}

// types/index.ts
export interface TableState {
  rows: TableRow[];
  editingRows: string[]; // Change from Set<string> to string[]
  searchQuery: string;
  page: number;
  rowsPerPage: number;
  sortConfig: SortConfig;
}

export interface ColumnState {
  columns: Column[];
  availableFields: string[];
}

export interface ImportError {
  row: number;
  field: string;
  message: string;
}