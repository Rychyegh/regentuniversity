'use client'

import Navbar from '@/components/Navbar'
import { DollarSign, CheckCircle, XCircle, Clock, RefreshCw, FileText } from 'lucide-react'
import { useState } from 'react'

interface FeeTransaction {
  id: string
  description: string
  amount: number
  date: string
  status: 'paid' | 'pending' | 'failed'
  reference: string
  receiptUrl?: string
}

export default function FeePaymentStatus() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Mock fee data
  const feeSummary = {
    totalFees: 5000.00,
    paid: 4500.00,
    outstanding: 500.00,
    percentagePaid: 90,
  }

  const transactions: FeeTransaction[] = [
    {
      id: '1',
      description: 'Tuition Fee - First Semester',
      amount: 2500.00,
      date: '2024-01-15',
      status: 'paid',
      reference: 'TXN-2024-001',
      receiptUrl: '#',
    },
    {
      id: '2',
      description: 'Tuition Fee - Second Semester',
      amount: 2000.00,
      date: '2024-01-10',
      status: 'paid',
      reference: 'TXN-2024-002',
      receiptUrl: '#',
    },
    {
      id: '3',
      description: 'Library Fee',
      amount: 100.00,
      date: '2024-01-08',
      status: 'paid',
      reference: 'TXN-2024-003',
      receiptUrl: '#',
    },
    {
      id: '4',
      description: 'Hostel Fee',
      amount: 500.00,
      date: '2024-01-20',
      status: 'pending',
      reference: 'TXN-2024-004',
    },
    {
      id: '5',
      description: 'Late Registration Fee',
      amount: 100.00,
      date: '2024-01-05',
      status: 'failed',
      reference: 'TXN-2024-005',
    },
  ]

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsRefreshing(false)
    alert('Fee status refreshed. Please check if your bank payment has been reflected.')
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Fee Payment Status</h1>
              <p className="text-gray-600">Track your fee payments and check if bank payments have been reflected</p>
            </div>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2 px-4 py-2 bg-regent-red text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Refreshing...' : 'Refresh Status'}</span>
            </button>
          </div>
        </div>

        {/* Fee Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">Total Fees</p>
              <DollarSign className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900">₵{feeSummary.totalFees.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">Amount Paid</p>
              <CheckCircle className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-green-600">₵{feeSummary.paid.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">Outstanding</p>
              <XCircle className="h-5 w-5 text-red-500" />
            </div>
            <p className="text-2xl font-bold text-red-600">₵{feeSummary.outstanding.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">Payment Progress</p>
              <Clock className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-blue-600">{feeSummary.percentagePaid}%</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${feeSummary.percentagePaid}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Payment Instructions */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6 rounded">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">How to Check Bank Payment Status</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
            <li>After making payment at the bank, wait 24-48 hours for processing</li>
            <li>Click the "Refresh Status" button above to check if your payment has been reflected</li>
            <li>If payment is still not showing after 48 hours, contact the accounts office</li>
            <li>Keep your bank receipt/reference number for verification</li>
          </ol>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-regent-red" />
            Transaction History
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Reference</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4 text-sm text-gray-900">{transaction.description}</td>
                    <td className="py-4 px-4 text-sm font-semibold text-gray-900">
                      ₵{transaction.amount.toFixed(2)}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {new Date(transaction.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 font-mono">{transaction.reference}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(
                          transaction.status
                        )}`}
                      >
                        {getStatusIcon(transaction.status)}
                        <span className="capitalize">{transaction.status}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {transaction.receiptUrl && transaction.status === 'paid' && (
                        <a
                          href={transaction.receiptUrl}
                          className="text-regent-red hover:underline text-sm"
                        >
                          Download Receipt
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
