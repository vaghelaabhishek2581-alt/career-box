'use client';
import * as React from 'react'
import { Award, Clock9, GraduationCap, MailCheck } from 'lucide-react';
import { DeleteOutlined, EyeOutlined } from '@ant-design/icons';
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
} from '@tanstack/react-table'
import { useEffect, useState } from 'react';
import { DatePicker } from 'antd';
import { Modal } from 'antd';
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
    action: string
}
export interface ActionProps {
    id: number;
}
export const ActionItems = ({ id }: ActionProps) => {
    const [open, setOpen] = useState(false);
    const [data, _setData] = React.useState([])
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await fetch('/api/general_inquiries/table');
                const data = await response.json();
                _setData(data);
            } catch (error) {
                console.error('Error fetching courses:', error);
            }
        };
        fetchCourses();
    }, [])
    const showModal = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };
    return (
        <>
            <div className='w-full space-y-[5px]'>
                <div className='flex justify-start space-x-[10px] items-center text-[11px] text-gray-600'>
                    <EyeOutlined style={{ fontSize: '20px' }} onClick={(row) => showModal()} />
                    <DeleteOutlined style={{ fontSize: '20px' }} />
                </div>
            </div>
            <Modal
                open={open}
                onCancel={handleCancel}
                footer={null}
                width={{
                    xs: '90%',
                    sm: '80%',
                    md: '70%',
                    lg: '60%',
                    xl: '80%',
                    xxl: '60%',
                }}
            >
                <div className='space-y-[10px] h-[400px] overflow-y-scroll'>
                    <div className='infoContainer'>
                        <h1 className='infoText'>Student Information</h1>
                        {
                            data.filter((item: any) => item.id === id).map((data: any, i:number) => (
                                <>
                                    <div className='pr-[30px]' key={i}>
                                        <div className='w-full p-[15px] bg-gray-50 rounded-[10px]  shadow-gray-200'>
                                            <div className='w-full grid grid-cols-2 gap-[10px]'>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Name</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.name}</div>
                                                </div>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Email</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.email}</div>
                                                </div>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Phone</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.phone}</div>
                                                </div>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Student ID</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.location}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ))
                        }
                    </div>
                    <div className='infoContainer'>
                        <h1 className='text-[18px]'>Academic Information</h1>
                        {
                            data.filter((item: any) => item.id === id).map((data: any, k: number) => (
                                <>
                                    <div className='pr-[30px]' key={k}>
                                        <div className='w-full p-[15px] bg-gray-50 rounded-[10px]  shadow-gray-200'>
                                            <div className='w-full grid grid-cols-2 gap-[10px]'>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Institute</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.university}</div>
                                                </div>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Course</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.course}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ))
                        }
                    </div>
                    <div className='infoContainer'>
                        <h1 className='text-[18px]'>Inquiry Details</h1>
                        {
                            data.filter((item: any) => item.id === id).map((data: any, j: number) => (
                                <>
                                    <div className='pr-[30px] space-y-[20px]' key={j}>
                                        <div className='w-full p-[15px] bg-gray-50 rounded-[10px]  shadow-gray-200'>
                                            <div className='w-full grid grid-cols-2 gap-[10px]'>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Subject</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.subject}</div>
                                                </div>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Message</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.message}</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='w-full p-[15px] bg-gray-50 rounded-[10px]  shadow-gray-200'>
                                            <div className='w-full grid grid-cols-2 gap-[10px]'>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Created At</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.createdAt}</div>
                                                </div>
                                                <div>
                                                    <span className='text-[12px] font-medium text-gray-400'>Last Updated</span>
                                                    <div className='text-[14px] text-blue-700 font-medium'>{data.updatedAt}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ))
                        }
                    </div>
                </div>
            </Modal>
        </>
    )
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
    columnHelper.accessor('action', {
        cell: ({ row }) => {
            return (
                <ActionItems id={row.original.id} />
            )
        }
    })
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
                                className='w-full rounded-lg  border-[1px] border-gray-400 p-[10px] text-gray-500 outline-none'
                                placeholder='Search...'
                            />
                        </div>
                        <div className='w-full'>
                            <select
                                className='w-full rounded-lg border-[1px] border-gray-400 p-[10px] text-gray-500 outline-none'
                                onChange={(e) => setPagination({ ...pagination, pageSize: parseInt(e.target.value) })}>
                                <option value="5">5</option>
                                <option value="10">10</option>
                                <option value="20">20</option>
                            </select>
                        </div>
                        <div className='w-full'>
                            <select
                                className='w-full rounded-lg border-[1px] border-gray-400  p-[10px] text-gray-500 outline-none'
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
                            <DatePicker.RangePicker style={{ width: '100%', height: '100%', padding: '10px', border: '1px solid #e4e4e4' }} />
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
