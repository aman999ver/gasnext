'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Eye, Edit, Trash2, MessageSquare, 
  Calendar, User, Building, Phone, Mail
} from 'lucide-react';

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [inquiryToDelete, setInquiryToDelete] = useState(null);
  const router = useRouter();

  useEffect(() => {
    checkAuthAndLoadData();
  }, []);

  const checkAuthAndLoadData = async () => {
    try {
      const response = await fetch('/api/auth/check');
      if (!response.ok) {
        router.push('/admin/login');
        return;
      }
      loadInquiries();
    } catch (error) {
      router.push('/admin/login');
    }
  };

  const loadInquiries = async () => {
    try {
      const response = await fetch('/api/inquiries');
      if (response.ok) {
        const data = await response.json();
        setInquiries(data);
      }
    } catch (error) {
      console.error('Error loading inquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateInquiryStatus = async (id, status) => {
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        setInquiries(prev => 
          prev.map(inq => 
            inq._id === id ? { ...inq, status } : inq
          )
        );
        // Show success message for status change
        const statusText = status === 'new' ? 'New' : status === 'read' ? 'Read' : 'Replied';
        alert(`Inquiry status updated to: ${statusText}`);
      } else {
        const errorData = await response.json();
        alert(`Failed to update status: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating inquiry status:', error);
      alert('Error updating inquiry status. Please try again.');
    }
  };

  const confirmDelete = (inquiry) => {
    setInquiryToDelete(inquiry);
    setShowDeleteModal(true);
  };

  const deleteInquiry = async () => {
    if (!inquiryToDelete) return;

    try {
      const response = await fetch(`/api/inquiries/${inquiryToDelete._id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setInquiries(prev => prev.filter(inq => inq._id !== inquiryToDelete._id));
        setShowDeleteModal(false);
        setInquiryToDelete(null);
        // Show success message
        alert('Inquiry deleted successfully!');
      } else {
        const errorData = await response.json();
        alert(`Failed to delete inquiry: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error deleting inquiry:', error);
      alert('Error deleting inquiry. Please try again.');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'read': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'replied': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading inquiries...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={{ color: 'inherit' }}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700" style={{ color: 'inherit' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => router.push('/admin/dashboard')}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                style={{ color: 'inherit' }}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white" style={{ color: 'inherit' }}>
                Manage Inquiries
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" style={{ color: 'inherit' }}>
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Inquiries', value: inquiries.length, icon: MessageSquare, color: 'from-blue-600 to-blue-700' },
            { title: 'New Inquiries', value: inquiries.filter(i => i.status === 'new').length, icon: Eye, color: 'from-green-600 to-green-700' },
            { title: 'Read Inquiries', value: inquiries.filter(i => i.status === 'read').length, icon: Calendar, color: 'from-yellow-600 to-yellow-700' },
            { title: 'Replied', value: inquiries.filter(i => i.status === 'replied').length, icon: Edit, color: 'from-purple-600 to-purple-700' }
          ].map((stat, index) => (
                         <motion.div
               key={stat.title}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5, delay: index * 0.1 }}
               className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
               style={{ color: 'inherit' }}
             >
               <div className="flex items-center justify-between">
                 <div>
                   <p className="text-sm font-medium text-gray-600 dark:text-gray-400" style={{ color: 'inherit' }}>
                     {stat.title}
                   </p>
                   <p className="text-3xl font-bold text-gray-900 dark:text-white" style={{ color: 'inherit' }}>
                     {stat.value}
                   </p>
                 </div>
                 <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                   <stat.icon className="w-6 h-6 text-white" />
                 </div>
               </div>
             </motion.div>
          ))}
        </div>

        {/* Inquiries Table */}
                 <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.4 }}
           className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
           style={{ color: 'inherit' }}
         >
           <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
             <h2 className="text-lg font-semibold text-gray-900 dark:text-white" style={{ color: 'inherit' }}>
               All Inquiries
             </h2>
           </div>
          
          {inquiries.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No inquiries found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                 <thead className="bg-gray-50 dark:bg-gray-700">
                   <tr>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style={{ color: 'inherit' }}>
                       Contact
                     </th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style={{ color: 'inherit' }}>
                       Message
                     </th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style={{ color: 'inherit' }}>
                       Date
                     </th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style={{ color: 'inherit' }}>
                       Status
                     </th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style={{ color: 'inherit' }}>
                       Actions
                     </th>
                   </tr>
                 </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {inquiries.map((inquiry) => (
                    <tr key={inquiry._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                             <td className="px-6 py-4 whitespace-nowrap">
                         <div>
                           <div className="text-sm font-medium text-gray-900 dark:text-white" style={{ color: 'inherit' }}>
                             {inquiry.name}
                           </div>
                           <div className="text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>
                             {inquiry.email}
                           </div>
                           {inquiry.phone && (
                             <div className="text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>
                               {inquiry.phone}
                             </div>
                           )}
                           {inquiry.company && (
                             <div className="text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>
                               {inquiry.company}
                             </div>
                           )}
                         </div>
                       </td>
                       <td className="px-6 py-4">
                         <div className="text-sm text-gray-900 dark:text-white max-w-xs truncate" style={{ color: 'inherit' }}>
                           {inquiry.message}
                         </div>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>
                         {formatDate(inquiry.createdAt)}
                       </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          value={inquiry.status || 'new'}
                          onChange={(e) => updateInquiryStatus(inquiry._id, e.target.value)}
                          className={`px-2 py-1 text-xs font-semibold rounded-full border-0 ${getStatusColor(inquiry.status || 'new')}`}
                        >
                          <option value="new">New</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => {
                              setSelectedInquiry(inquiry);
                              setShowModal(true);
                            }}
                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => updateInquiryStatus(inquiry._id, 'read')}
                            className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => confirmDelete(inquiry)}
                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>

      {/* Inquiry Detail Modal */}
      <AnimatePresence>
        {showModal && selectedInquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowModal(false)}
          >
                         <motion.div
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
               onClick={(e) => e.stopPropagation()}
               style={{ color: 'inherit' }}
             >
               <div className="flex justify-between items-start mb-6">
                 <h3 className="text-xl font-semibold text-gray-900 dark:text-white" style={{ color: 'inherit' }}>
                   Inquiry Details
                 </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>

                             <div className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="flex items-center space-x-3">
                     <User className="w-5 h-5 text-gray-400" />
                     <div>
                       <p className="text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>Name</p>
                       <p className="font-medium text-gray-900 dark:text-white" style={{ color: 'inherit' }}>{selectedInquiry.name}</p>
                     </div>
                   </div>
                   <div className="flex items-center space-x-3">
                     <Mail className="w-5 h-5 text-gray-400" />
                     <div>
                       <p className="text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>Email</p>
                       <p className="font-medium text-gray-900 dark:text-white" style={{ color: 'inherit' }}>{selectedInquiry.email}</p>
                     </div>
                   </div>
                   {selectedInquiry.phone && (
                     <div className="flex items-center space-x-3">
                       <Phone className="w-5 h-5 text-gray-400" />
                       <div>
                         <p className="text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>Phone</p>
                         <p className="font-medium text-gray-900 dark:text-white" style={{ color: 'inherit' }}>{selectedInquiry.phone}</p>
                       </div>
                     </div>
                   )}
                   {selectedInquiry.company && (
                     <div className="flex items-center space-x-3">
                       <Building className="w-5 h-5 text-gray-400" />
                       <div>
                         <p className="text-sm text-gray-500 dark:text-gray-400" style={{ color: 'inherit' }}>Company</p>
                         <p className="font-medium text-gray-900 dark:text-white" style={{ color: 'inherit' }}>{selectedInquiry.company}</p>
                       </div>
                     </div>
                   )}
                 </div>

                                 <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                   <p className="text-sm text-gray-500 dark:text-gray-400 mb-2" style={{ color: 'inherit' }}>Message</p>
                   <p className="text-gray-900 dark:text-white whitespace-pre-wrap" style={{ color: 'inherit' }}>
                     {selectedInquiry.message}
                   </p>
                 </div>

                 <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                   <p className="text-sm text-gray-500 dark:text-gray-400 mb-2" style={{ color: 'inherit' }}>Received</p>
                   <p className="text-gray-900 dark:text-white" style={{ color: 'inherit' }}>
                     {formatDate(selectedInquiry.createdAt)}
                   </p>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && inquiryToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowDeleteModal(false)}
          >
                         <motion.div
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full"
               onClick={(e) => e.stopPropagation()}
               style={{ color: 'inherit' }}
             >
               <div className="text-center">
                 <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/20 mb-4">
                   <Trash2 className="h-6 w-6 text-red-600 dark:text-red-400" />
                 </div>
                 <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2" style={{ color: 'inherit' }}>
                   Delete Inquiry
                 </h3>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mb-6" style={{ color: 'inherit' }}>
                   Are you sure you want to delete the inquiry from <strong>{inquiryToDelete.name}</strong>? This action cannot be undone.
                 </p>
                                 <div className="flex space-x-3 justify-center">
                   <button
                     onClick={() => setShowDeleteModal(false)}
                     className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                     style={{ color: 'inherit' }}
                   >
                     Cancel
                   </button>
                   <button
                     onClick={deleteInquiry}
                     className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
                     style={{ color: 'inherit' }}
                   >
                     Delete
                   </button>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
