'use client';

// app/page.tsx
import { Container, Box, Paper } from '@mui/material';
import DataTable from '@/components/Table/DataTable';
import TableToolbar from '@/components/Table/TableToolbar';

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        py: 4,
      }}
    >
      <Container maxWidth="xl">
        <Paper elevation={2}>
          <TableToolbar />
          <DataTable />
        </Paper>
      </Container>
    </Box>
  );
}