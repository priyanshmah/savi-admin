import React, { useState } from "react";
import { Search, ChevronLeft, ChevronRight, ArrowUpDown, Filter, Download } from "lucide-react";
import { Button } from "./Button";
import { Input, Select } from "./Input";

export function DataTable({
  columns,
  data = [],
  searchKey = "productName",
  searchPlaceholder = "Search records...",
  filterOptions = [],
  onFilterChange,
  bulkActions = null,
  onRowClick = null,
  emptyMessage = "No records found.",
  onExportCsv = null,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [selectedRows, setSelectedRows] = useState([]);
  const pageSize = 8;

  // Search & Filter
  const filteredData = data.filter((row) => {
    const searchVal = String(row[searchKey] || row.name || row.title || row.orderNumber || "").toLowerCase();
    const matchesSearch = searchVal.includes(searchQuery.toLowerCase());
    
    if (selectedFilter !== "ALL" && filterOptions.length > 0) {
      const rowStatus = row.status || row.category || row.segment || row.shippingStatus;
      return matchesSearch && rowStatus === selectedFilter;
    }
    return matchesSearch;
  });

  // Sorting
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0;
    const aVal = a[sortColumn];
    const bVal = b[sortColumn];
    if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (colKey) => {
    if (sortColumn === colKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(colKey);
      setSortDirection("asc");
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(paginatedData.map((r, idx) => r._id || idx));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((rId) => rId !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Table Header Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-100 dark:text-slate-100 light:text-slate-900 border border-slate-800 dark:border-slate-800 light:border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 text-sm"
            />
          </div>

          {filterOptions.length > 0 && (
            <div className="w-48">
              <Select
                value={selectedFilter}
                onChange={(e) => {
                  setSelectedFilter(e.target.value);
                  if (onFilterChange) onFilterChange(e.target.value);
                  setCurrentPage(1);
                }}
                options={[{ label: "All Categories / Status", value: "ALL" }, ...filterOptions]}
              />
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onExportCsv && (
            <Button variant="secondary" size="sm" onClick={() => onExportCsv(sortedData)}>
              <Download className="w-4 h-4" /> Export CSV
            </Button>
          )}

          {selectedRows.length > 0 && bulkActions && (
            <div className="flex items-center gap-2">
              {bulkActions(selectedRows, () => setSelectedRows([]))}
            </div>
          )}
        </div>
      </div>

      {/* Table Container */}
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800/80">
              <tr>
                <th className="p-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedRows.length > 0 && selectedRows.length === paginatedData.length}
                    onChange={handleSelectAll}
                    className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-500"
                  />
                </th>
                {columns.map((col, idx) => (
                  <th
                    key={idx}
                    className="p-4 font-semibold select-none cursor-pointer hover:text-slate-200"
                    onClick={() => col.sortable !== false && col.accessor && handleSort(col.accessor)}
                  >
                    <div className="flex items-center gap-1.5">
                      {col.header}
                      {col.sortable !== false && col.accessor && (
                        <ArrowUpDown className="w-3.5 h-3.5 opacity-60" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 dark:divide-slate-800/60 light:divide-slate-200">
              {paginatedData.length > 0 ? (
                paginatedData.map((row, idx) => {
                  const rowId = row._id || idx;
                  const isSelected = selectedRows.includes(rowId);
                  return (
                    <tr
                      key={rowId}
                      onClick={() => onRowClick && onRowClick(row)}
                      className={`hover:bg-slate-800/40 dark:hover:bg-slate-800/40 light:hover:bg-slate-100/70 transition-colors ${
                        isSelected ? "bg-amber-500/10" : ""
                      } ${onRowClick ? "cursor-pointer" : ""}`}
                    >
                      <td className="p-4" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectRow(rowId)}
                          className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-500"
                        />
                      </td>
                      {columns.map((col, cIdx) => (
                        <td key={cIdx} className="p-4 align-middle">
                          {col.cell ? col.cell(row) : row[col.accessor]}
                        </td>
                      ))}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={columns.length + 1} className="p-8 text-center text-slate-400">
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between p-4 bg-slate-900/60 border-t border-slate-800/80 text-xs text-slate-400">
          <div>
            Showing <span className="font-semibold text-slate-200">{sortedData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</span> to{" "}
            <span className="font-semibold text-slate-200">{Math.min(currentPage * pageSize, sortedData.length)}</span> of{" "}
            <span className="font-semibold text-slate-200">{sortedData.length}</span> results
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </Button>
            <span className="px-2 font-medium text-slate-300">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            >
              Next <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
