'use client';

// components/Table/TableToolbar.tsx
import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Toolbar,
  Typography,
  InputAdornment,
  alpha,
  Chip,
  Fade,
} from '@mui/material';
import {
  Search,
  FileUpload,
  FileDownload,
  ViewColumn,
  FilterList,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { setSearchQuery } from '@/redux/slices/tableSlice';
import ManageColumnsModal from './ManageColumnsModal';
import ImportCSV from '../ImportExport/ImportCSV';
import ExportCSV from '../ImportExport/ExportCSV';

export default function TableToolbar() {
  const dispatch = useDispatch();
  const { searchQuery, rows } = useSelector((state: RootState) => state.table);
  const [columnsModalOpen, setColumnsModalOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <>
      <Toolbar
        sx={{
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          py: 2,
          backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.02),
          borderBottom: 1,
          borderColor: 'divider',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 2,
          alignItems: { xs: 'stretch', md: 'center' },
        }}
      >
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2,
          flex: 1,
        }}>
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                background: (theme) =>
                  `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
              }}
            >
              Data Table Manager
            </Typography>
            <Fade in={rows.length > 0}>
              <Chip
                label={`${rows.length} record${rows.length !== 1 ? 's' : ''}`}
                size="small"
                sx={{
                  mt: 0.5,
                  fontWeight: 600,
                  fontSize: '0.7rem',
                  backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.1),
                  color: 'primary.main',
                }}
              />
            </Fade>
          </Box>

          <TextField
            placeholder="Search all fields..."
            value={searchQuery}
            onChange={handleSearchChange}
            size="small"
            sx={{
              flex: 1,
              maxWidth: 400,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                backgroundColor: 'background.paper',
                transition: 'all 0.3s',
                '&:hover': {
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                },
                '&.Mui-focused': {
                  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                  '& fieldset': {
                    borderWidth: 2,
                  },
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'primary.main' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <ImportCSV />
          <ExportCSV />
          <Button
            variant="outlined"
            startIcon={<ViewColumn />}
            onClick={() => setColumnsModalOpen(true)}
            sx={{
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 600,
              borderWidth: 2,
              px: 2.5,
              '&:hover': {
                borderWidth: 2,
                backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.05),
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              },
              transition: 'all 0.2s',
            }}
          >
            Manage Columns
          </Button>
        </Box>
      </Toolbar>

      <ManageColumnsModal
        open={columnsModalOpen}
        onClose={() => setColumnsModalOpen(false)}
      />
    </>
  );
}