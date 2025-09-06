'use client';
import * as React from 'react'
import { Award, Clock9, GraduationCap, MailCheck } from 'lucide-react';
import { Phone } from 'lucide-react';
import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
    getFilteredRowModel,
    getPaginationRowModel,
    PaginationState,
    getSortedRowModel,
    SortingState,
    filterFns,
    AccessorKeyColumnDef,

} from '@tanstack/react-table'
import { useEffect, useState } from 'react';
import { DatePicker } from 'antd';

interface Inquiry {
    id: number;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    status: string;
    date: string;
    location: string;
    priority: string;
    category: string;
    attachments: any;
    createdAt: string;
    updatedAt: string;
    course: string;
    university: string;
}
// Example data - Replace with actual API call
const columnHelper = createColumnHelper<Inquiry>()
const columns = [
    columnHelper.accessor('name', {
        cell: info => info.getValue(),
    }),
    columnHelper.accessor('email', {
        // cell: info => info.getValue(),
        cell: ({ row }) => {
            return (
                <div className='w-full space-y-[5px]'>
                    <div className='flex justify-start space-x-[10px] items-center text-[16px] text-blue-600'>
                        <MailCheck size={15} />
                        <div>{row.original.email}</div>
                    </div>
                    <div className='flex justify-start space-x-[10px] items-center text-gray-500'>
                        <Phone size={15} />
                        <div>{row.original.createdAt}</div>
                    </div>
                </div>
            )
        }
    }),
    columnHelper.accessor('course', {
        cell: ({ row }) => {
            return (
                <div className='w-full space-y-[5px]'>
                    <div className='flex justify-start space-x-[10px] items-center text-[16px] text-blue-600'>
                        <GraduationCap size={15} />
                        <div>{row.original.course}</div>
                    </div>
                    <div className='flex justify-start space-x-[10px] items-center text-gray-500'>
                        <Award size={15} />
                        <div>{row.original.university}</div>
                    </div>
                </div>
            )
        }
    }),
    columnHelper.accessor('createdAt', {
        cell: ({ row }) => {
            return (
                <div className='w-full space-y-[5px]'>
                    <div className='flex justify-start space-x-[10px] items-center text-[11px] text-gray-600'>
                        <Clock9 size={15} />
                        <div>{row.original.createdAt}</div>
                    </div>
                </div>
            )
        }
    }),
    columnHelper.accessor('status', {
        cell: info => info.getValue(),
    }),
]
const studenInquiries = () => {
    const [data, _setData] = React.useState([])
    const [globalFilter, setGlobalFilter] = React.useState('')

    const [columnFilters, setColumnFilters] = React.useState([
        {
            id: 'status',
            value: 'All Status',
            filterFn: (row: any, columnId: string, filterValue: string) => {
                if (filterValue === 'All Status') {
                    return true;
                }
                return row.getValue(columnId)?.toString().toLowerCase().includes(filterValue.toLowerCase());
            }
        }
    ])
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0, //initial page index
        pageSize: 5, //default page size
    });
    const [sorting, setSorting] = useState<SortingState>([])

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onGlobalFilterChange: setGlobalFilter,
        getPaginationRowModel: getPaginationRowModel(),
        onPaginationChange: setPagination,
        getSortedRowModel: getSortedRowModel(),
        state: {
            globalFilter,
            pagination,
            sorting,
            columnFilters,
        },
        onSortingChange: setSorting,
        enableColumnFilters: true,
        enableGlobalFilter: true,
        enableSorting: true
    })

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await fetch('/api/general_inquiries/table');
                const data = await response.json();
                _setData(data);
                setColumnFilters([]);
            } catch (error) {
                console.error('Error fetching courses:', error);
            }
        };
        fetchCourses();
    }, [])
    return (
        <>
            <div className='space-y-[30px] mt-[50px]'>
                <div className='w-full p-[15px] bg-white shadow-lg rounded-lg border-[1px] border-blue-600'>
                    <div className='grid grid-cols-2 lg:grid-cols-4 gap-2'>
                        <div className='w-full'>
                            <input
                                type='text'
                                value={globalFilter}
                                onChange={(e) => setGlobalFilter(e.target.value)}
                                className='w-full rounded-lg border-[1px] border-gray-300 p-[10px] text-gray-500 outline-none'
                                placeholder='Search...'
                            />
                        </div>
                        <div className='w-full'>
                            <select
                                className='w-full rounded-lg border-[1px] border-gray-300 p-[10px] text-gray-500 outline-none'
                                onChange={(e) => setPagination({ ...pagination, pageSize: parseInt(e.target.value) })}>
                                <option value="5">5</option>
                                <option value="10">10</option>
                                <option value="20">20</option>
                            </select>
                        </div>
                        <div className='w-full'>
                            <select
                                className='w-full rounded-lg border-[1px] border-gray-300 p-[10px] text-gray-500 outline-none'
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value === 'All Status') {
                                        setColumnFilters([]); // Clear all filters when "All Status" is selected
                                    } else {
                                        setColumnFilters([{
                                            id: 'status',
                                            value: value,
                                            filterFn: (row: any, columnId: string, filterValue: string) => {
                                                const cellValue = row.getValue(columnId);
                                                return cellValue?.toString().toLowerCase() === filterValue.toLowerCase();
                                            }
                                        }]);
                                    }
                                }}
                            >
                                <option value="All Status">All Status</option>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>
                        <div className='w-full'>
                            <DatePicker.RangePicker style={{ width: '100%', height: '100%', padding: '10px' }} />
                        </div>
                    </div>
                </div>
                <div>
                    <div className="relative overflow-x-auto rounded-t-xl border-[1px] border-blue-400 bg-gradient-to-b from-blue-50 to-white shadow-lg">
                        <div className="min-w-[600px] sm:min-w-full">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-blue-100 to-blue-200">
                                    {table.getHeaderGroups().map(headerGroup => (
                                        <tr key={headerGroup.id}>
                                            {headerGroup.headers.map(header => (
                                                <th
                                                    key={header.id}
                                                    colSpan={header.colSpan}
                                                    className="px-6 py-3 text-left text-sm font-bold text-gray-900 uppercase tracking-wider"
                                                    onClick={header.column.getToggleSortingHandler()}
                                                >
                                                    {flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )}
                                                    {header.column.getIsSorted() ? (
                                                        <span className="ml-2 text-sm font-semibold text-gray-500">
                                                            {header.column.getIsSorted() === 'desc' ? '↓' : '↑'}
                                                        </span>
                                                    ) : null}
                                                </th>
                                            ))}
                                        </tr>
                                    ))}
                                </thead>
                                <tbody className="divide-y divide-blue-100">
                                    {table.getRowModel().rows.map((row, rowIndex) => (
                                        <tr
                                            key={row.id}
                                            className={`transition-all ${rowIndex % 2 === 0 ? 'bg-white' : 'bg-blue-50'
                                                } hover:bg-blue-100`}
                                        >
                                            {row.getVisibleCells().map(cell => (
                                                <td
                                                    key={cell.id}
                                                    className="px-4 py-3 text-sm text-gray-800 whitespace-nowrap md:px-6 md:py-4"
                                                >
                                                    {flexRender(
                                                        cell.column.columnDef.cell,
                                                        cell.getContext()
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    {/* Pagination Controls */}
                    <div className="px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-b-xl bg-blue-50  border-b-[1px] border-x-[1px] border-blue-400">
                        <div className="text-sm font-medium text-blue-800">
                            Showing {table.getRowModel().rows.length} of {table.getRowCount()} results
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <button
                                className="px-3 py-1 rounded-md text-sm font-medium bg-blue-500 text-white hover:bg-amber-600 disabled:opacity-50 transition-colors"
                                onClick={() => table.firstPage()}
                                disabled={!table.getCanPreviousPage()}
                            >
                                First
                            </button>
                            <button
                                className="px-3 py-1 rounded-md text-sm font-medium bg-amber-400 text-white hover:bg-amber-500 disabled:opacity-50 transition-colors"
                                onClick={() => table.previousPage()}
                                disabled={!table.getCanPreviousPage()}
                            >
                                Previous
                            </button>
                            <span className="text-sm font-medium text-amber-800 px-2">
                                Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                            </span>
                            <button
                                className="px-3 py-1 rounded-md text-sm font-medium bg-amber-400 text-white hover:bg-amber-500 disabled:opacity-50 transition-colors"
                                onClick={() => table.nextPage()}
                                disabled={!table.getCanNextPage()}
                            >
                                Next
                            </button>
                            <button
                                className="px-3 py-1 rounded-md text-sm font-medium bg-amber-500 text-white hover:bg-amber-600 disabled:opacity-50 transition-colors"
                                onClick={() => table.lastPage()}
                                disabled={!table.getCanNextPage()}
                            >
                                Last
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default studenInquiries;
