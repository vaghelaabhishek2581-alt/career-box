'use client';
import React, { useState, useEffect, Suspense } from 'react';
import BusinessLayout from '@/components/layouts/AdminLayout';
import SearchAndFilters from '@/components/common/SearchAndFilters';
import {
  ChevronUpDownIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  CheckCircleIcon,
  XCircleIcon,
  NoSymbolIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  XMarkIcon,
  EyeIcon,
  CheckBadgeIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import ConfirmationDialog from '@/components/common/ConfirmationDialog';
import Link from 'next/link';
import PageHeader from '@/components/common/PageHeader';
import { useRouter } from "next/navigation";
import Loading from '@/components/loading/loading';
const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'Approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'blocked', label: 'Blocked' },
  { value: 'suspended', label: 'Suspended' }
];
const BusinessList = () => {
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [showStatusMenu, setShowStatusMenu] = useState<number | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [biz, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBusiness, setSelectedBusiness] = useState<any>(null);
  const [filteredBusinesses, setFilteredBusinesses] = useState<any[]>([]);
  const router = useRouter();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/businesses');
        const data = await response.json();
        setBusinesses(data);
        setFilteredBusinesses(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching businesses:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  useEffect(() => {
    let filtered = [...biz];
    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(business =>
        (business as any).name.toLowerCase().includes(searchLower) ||
        (business as any).email.toLowerCase().includes(searchLower) ||
        (business as any).phone.includes(searchTerm) ||
        (business as any).location.toLowerCase().includes(searchLower)
      );
    }
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(business => (business as any).status.toLowerCase() === statusFilter.toLowerCase());
    }
    // Apply date range filter
    if (dateRange.start && dateRange.end) {
      filtered = filtered.filter(business => {
        const businessDate = new Date((business as any).createdAt);
        const startDate = new Date(dateRange.start);
        const endDate = new Date(dateRange.end);
        return businessDate >= startDate && businessDate <= endDate;
      });
    }
    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[sortField as keyof typeof a];
      const bValue = b[sortField as keyof typeof b];
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      }
      return aValue < bValue ? 1 : -1;
    });
    setFilteredBusinesses(filtered);
  }, [searchTerm, statusFilter, dateRange, sortField, sortDirection, biz]);
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };
  const handleStatusChange = (status: string) => {
    setStatusFilter(status);
  };
  const handleDateRangeChange = (range: { start: string; end: string }) => {
    setDateRange(range);
  };
  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setDateRange({ start: '', end: '' });
  };
  const handleStatusUpdate = (business: any, status: string) => {
    setSelectedBusiness(business);
    setNewStatus(status);
    setShowStatusDialog(true);
    setShowStatusMenu(null);
  };
  const confirmStatusUpdate = () => {
    if (selectedBusiness && newStatus) {
      // Update the business's status in the filtered list
      setFilteredBusinesses((prevBusinesses: any[]) =>
        prevBusinesses.map(business =>
          business.id === selectedBusiness.id
            ? { ...business, status: newStatus }
            : business
        )
      );
      setShowStatusDialog(false);
      setSelectedBusiness(null);
      setNewStatus('');
    }
  };
  const toggleStatusMenu = (businessId: number) => {
    setShowStatusMenu(showStatusMenu === businessId ? null : businessId);
  };
  const handleViewDetails = (business: any) => {
    setSelectedBusiness(business);
    setShowDetailsModal(true);
  };
  const handleAdd = () => {
    // Implement the logic to add a new business
  };
  return (
    <BusinessLayout>
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <PageHeader
            title="Businesses"
            color="text-[24px] text-blue-600"
            subtitle='Manage business accounts and verifications'
            buttons={[
              {
                labels: 'Verify Business',
                icon: <CheckBadgeIcon className="w-5 h-5" />,
                klass: 'bg-white text-blue-600 px-4 h-[40px] rounded-md hover:bg-blue-600 hover:text-white transition-colors cursor-pointer flex justify-start items-center space-x-[10px]"',
                onClick: () => {
                  router.push('/organization-verify');
                },
              },
              {
                labels: 'Add Business',
                icon: <PlusIcon className="w-5 h-5" />,
                klass: 'bg-blue-600 text-white px-4 h-[40px] rounded-md hover:bg-white hover:text-blue-600 transition-colors cursor-pointer flex justify-start items-center space-x-[10px] ',
                onClick: () => {
                  handleAdd
                },
              }
            ]}
          ></PageHeader>
          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Businesses */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Businesses</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">1,789</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <BuildingOfficeIcon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="text-green-500 mr-1">↑ 12%</span>
                  <span>from last month</span>
                </div>
              </div>
            </div>
            {/* Pending Verifications */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Verifications</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">45</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-full">
                  <ExclamationTriangleIcon className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="text-red-500 mr-1">↓ 8%</span>
                  <span>from last month</span>
                </div>
              </div>
            </div>
            {/* Verified Businesses */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Verified Businesses</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">1,654</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircleIcon className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="text-green-500 mr-1">↑ 15%</span>
                  <span>from last month</span>
                </div>
              </div>
            </div>
            {/* Blocked Businesses */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Blocked Businesses</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">90</p>
                </div>
                <div className="bg-red-100 p-3 rounded-full">
                  <NoSymbolIcon className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="text-red-500 mr-1">↓ 5%</span>
                  <span>from last month</span>
                </div>
              </div>
            </div>
          </div>
          {/* Search and Filters */}
          <SearchAndFilters
            searchPlaceholder="Search by name, email, phone, location or type..."
            statusOptions={statusOptions}
            onSearch={handleSearch}
            onStatusChange={handleStatusChange}
            onDateRangeChange={handleDateRangeChange}
            onClearFilters={handleClearFilters}
          />
          {/* Table */}
          <div className="bg-white rounded-lg shadow">
            <div className="overflow-x-auto bg-white dark:bg-neutral-700 overflow-y-scroll">
              <table className="w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="pl-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <button
                        onClick={() => handleSort('name')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Business
                        <ChevronUpDownIcon className="w-4 h-4" />
                      </button>
                    </th>
                    <th className="pl-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="pl-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <button
                        onClick={() => handleSort('type')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Type
                        <ChevronUpDownIcon className="w-4 h-4" />
                      </button>
                    </th>
                    <th className="pl-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <button
                        onClick={() => handleSort('createdAt')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Created At
                        <ChevronUpDownIcon className="w-4 h-4" />
                      </button>
                    </th>
                    <th className="pl-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="pl-3 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredBusinesses.map((business) => (
                    <tr key={business.id} className="hover:bg-gray-50 overflow-x-scroll">
                      <td className="pl-3 py-2  whitespace-nowrap">
                        <div className="flex items-center">
                          <BuildingOfficeIcon className="w-5 h-5 text-gray-400 mr-2" />
                          <div>
                            <div className="text-sm font-medium text-gray-900">{business.name}</div>
                            <div className="text-sm text-gray-500">{business.location}</div>
                          </div>
                        </div>
                      </td>
                      <td className="pl-3 py-2  whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{business.email}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <PhoneIcon className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{business.phone}</span>
                        </div>
                      </td>
                      <td className="pl-3 py-2 whitespace-nowrap">
                        <span className="text-sm text-gray-900">{business.type}</span>
                      </td>
                      <td className="pl-3 py-2 whitespace-nowrap">
                        <div className="flex items-center">
                          <ClockIcon className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{business.createdAt}</span>
                        </div>
                      </td>
                      <td className="pl-3 py-2 whitespace-nowrap">
                        <div className="relative inline-block text-left">
                          <button
                            onClick={() => toggleStatusMenu(business.id)}
                            className="flex items-center py-1 rounded-md hover:bg-gray-50"
                          >
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${business.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                              business.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                business.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                  business.status === 'Blocked' ? 'bg-gray-100 text-gray-800' :
                                    'bg-orange-100 text-orange-800'
                              }`}>
                              {business.status}
                            </span>
                            <ChevronUpDownIcon className="w-4 h-4 text-gray-400" />
                          </button>
                          {showStatusMenu === business.id && (
                            <div className="absolute z-50 left-0 mt-2 w-56 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                              <div className="py-1" role="menu">
                                <button
                                  onClick={() => handleStatusUpdate(business, 'Pending')}
                                  className="flex items-center w-full px-4 py-2 text-sm text-yellow-700 hover:bg-gray-50 border-b border-gray-100"
                                  role="menuitem"
                                >
                                  <ExclamationTriangleIcon className="w-4 h-4 text-yellow-500" />
                                  <span>Set as Pending</span>
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(business, 'Approved')}
                                  className="flex items-center w-full px-4 py-2 text-sm text-green-700 hover:bg-gray-50 border-b border-gray-100"
                                  role="menuitem"
                                >
                                  <CheckCircleIcon className="w-4 h-4 text-green-500" />
                                  <span>Mark as Approved</span>
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(business, 'Rejected')}
                                  className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-gray-50 border-b border-gray-100"
                                  role="menuitem"
                                >
                                  <XCircleIcon className="w-4 h-4 text-red-500" />
                                  <span>Mark as Rejected</span>
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(business, 'Blocked')}
                                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100"
                                  role="menuitem"
                                >
                                  <NoSymbolIcon className="w-4 h-4 text-gray-500" />
                                  <span>Block Business</span>
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(business, 'Suspended')}
                                  className="flex items-center w-full px-4 py-2 text-sm text-orange-700 hover:bg-gray-50"
                                  role="menuitem"
                                >
                                  <ClockIcon className="w-4 h-4 text-orange-500" />
                                  <span>Suspend Business</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="pl-3 py-2 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleViewDetails(business)}
                          className="text-blue-600 hover:text-blue-900 flex items-center gap-1 justify-end"
                        >
                          <EyeIcon className="w-4 h-4" />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
        {/* Status Update Confirmation Dialog */}
        <ConfirmationDialog
          isOpen={showStatusDialog}
          onClose={() => setShowStatusDialog(false)}
          onConfirm={confirmStatusUpdate}
          title="Update Business Status"
          message={`Are you sure you want to update this business's status to ${newStatus}?`}
          confirmButtonText={
            newStatus === 'Pending' ? 'Set as Pending' :
              newStatus === 'Approved' ? 'Mark as Approved' :
                newStatus === 'Rejected' ? 'Mark as Rejected' :
                  newStatus === 'Blocked' ? 'Block Business' :
                    'Suspend Business'
          }
          confirmButtonColor={
            newStatus === 'Pending' ? 'bg-yellow-600 hover:bg-yellow-700' :
              newStatus === 'Approved' ? 'bg-green-600 hover:bg-green-700' :
                newStatus === 'Rejected' ? 'bg-red-600 hover:bg-red-700' :
                  newStatus === 'Blocked' ? 'bg-gray-600 hover:bg-gray-700' :
                    'bg-orange-600 hover:bg-orange-700'
          }
          icon={
            newStatus === 'Pending' ? <ExclamationTriangleIcon className="w-6 h-6 text-yellow-500" /> :
              newStatus === 'Approved' ? <CheckCircleIcon className="w-6 h-6 text-green-500" /> :
                newStatus === 'Rejected' ? <XCircleIcon className="w-6 h-6 text-red-500" /> :
                  newStatus === 'Blocked' ? <NoSymbolIcon className="w-6 h-6 text-gray-500" /> :
                    <ClockIcon className="w-6 h-6 text-orange-500" />
          }
        />
        {/* View Details Modal */}
        {showDetailsModal && selectedBusiness && (
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-start justify-center pt-20 pb-12 px-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-4xl shadow-xl">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  Business Details
                </h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
              {/* Modal Content with Scroll */}
              <div className="max-h-[calc(100vh-300px)] overflow-y-auto">
                <div className="p-6 space-y-6">
                  {/* Business Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-700 mb-4">Business Information</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-500">Name</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.name}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Type</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.type}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Email</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Phone</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.phone}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Location</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.location}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Website</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.website}</p>
                      </div>
                    </div>
                  </div>
                  {/* Business Details */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-700 mb-4">Business Details</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-500">Description</label>
                        <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{selectedBusiness.description}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Status</label>
                        <p className="mt-1">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${selectedBusiness.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            selectedBusiness.status === 'Verified' ? 'bg-green-100 text-green-800' :
                              selectedBusiness.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                selectedBusiness.status === 'Blocked' ? 'bg-gray-100 text-gray-800' :
                                  'bg-orange-100 text-orange-800'
                            }`}>
                            {selectedBusiness.status}
                          </span>
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Created At</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.createdAt}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-500">Last Updated</label>
                        <p className="mt-1 text-sm text-gray-900">{selectedBusiness.updatedAt}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Modal Footer */}
              <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </BusinessLayout>
  );
};
export default BusinessList;