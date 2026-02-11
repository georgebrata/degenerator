/**
 * DataTable Component
 * Organism component for data tables
 */

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Box,
  TableSortLabel,
} from '@mui/material';
import { forwardRef, useState, ReactNode } from 'react';
import { Spinner } from '../atoms/Spinner';
import { EmptyState } from '../molecules/EmptyState';

export interface DataTableColumn<T = unknown> {
  id: string;
  label: string;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
}

export interface DataTableProps<T = unknown> {
  columns: DataTableColumn<T>[];
  rows: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  pagination?: {
    page: number;
    rowsPerPage: number;
    totalRows: number;
    onPageChange: (page: number) => void;
    onRowsPerPageChange: (rowsPerPage: number) => void;
  };
  defaultOrderBy?: string;
  defaultOrder?: 'asc' | 'desc';
}

export const DataTable = forwardRef(
  <T extends Record<string, unknown>>(
    {
      columns,
      rows,
      loading = false,
      emptyMessage = 'No data available',
      onRowClick,
      pagination,
      defaultOrderBy,
      defaultOrder = 'asc',
    }: DataTableProps<T>,
    ref: React.Ref<HTMLDivElement>
  ) => {
    const [orderBy, setOrderBy] = useState<string>(defaultOrderBy || '');
    const [order, setOrder] = useState<'asc' | 'desc'>(defaultOrder);

    const handleSort = (columnId: string) => {
      const isAsc = orderBy === columnId && order === 'asc';
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(columnId);
    };

    const sortedRows = [...rows].sort((a, b) => {
      if (!orderBy) return 0;
      const aValue = a[orderBy];
      const bValue = b[orderBy];
      
      if (aValue === bValue) return 0;
      
      const comparison = aValue > bValue ? 1 : -1;
      return order === 'asc' ? comparison : -comparison;
    });

    if (loading) {
      return <Spinner center />;
    }

    if (rows.length === 0) {
      return <EmptyState title={emptyMessage} />;
    }

    return (
      <Box ref={ref}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell key={column.id} align={column.align || 'left'}>
                    {column.sortable ? (
                      <TableSortLabel
                        active={orderBy === column.id}
                        direction={orderBy === column.id ? order : 'asc'}
                        onClick={() => handleSort(column.id)}
                      >
                        {column.label}
                      </TableSortLabel>
                    ) : (
                      column.label
                    )}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedRows.map((row, index) => (
                <TableRow
                  key={index}
                  hover
                  onClick={() => onRowClick?.(row)}
                  sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
                >
                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align || 'left'}>
                      {column.render ? column.render(row) : String(row[column.id])}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {pagination && (
          <TablePagination
            component="div"
            count={pagination.totalRows}
            page={pagination.page}
            onPageChange={(_, newPage) => pagination.onPageChange(newPage)}
            rowsPerPage={pagination.rowsPerPage}
            onRowsPerPageChange={(e) => pagination.onRowsPerPageChange(parseInt(e.target.value, 10))}
          />
        )}
      </Box>
    );
  }
);

DataTable.displayName = 'DataTable';
