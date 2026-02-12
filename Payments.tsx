import React, { useState } from 'react';
import { 
  BookOpen, User, BarChart3, FileText, CreditCard,
  LogOut, Menu, X, ChevronRight, Download, Receipt,
  CheckCircle2, Clock, DollarSign, AlertCircle, TrendingUp
} from 'lucide-react';

interface PaymentsProps {
  onBack: () => void;
  onOpenDashboard?: () => void;
  onOpenMyCourses?: () => void;
  onOpenProgress?: () => void;
  onOpenMaterials?: () => void;
  onOpenProfile?: () => void;
  onLogout?: () => void;
  userName?: string;
}

const Payments: React.FC<PaymentsProps> = ({ 
  onBack, 
  onOpenDashboard, 
  onOpenMyCourses, 
  onOpenProgress, 
  onOpenMaterials, 
  onOpenProfile, 
  onLogout, 
  userName = 'Student' 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [partPaymentAmount, setPartPaymentAmount] = useState('');

  const totalFee = 3500000;
  const paidAmount = 2100000;
  const dueAmount = totalFee - paidAmount;
  const paymentProgress = (paidAmount / totalFee) * 100;
  const remainingAfterPartPayment = dueAmount - (parseInt(partPaymentAmount) || 0);
  const fullPaymentDiscount = 50000;
  const fullPaymentTotal = dueAmount - fullPaymentDiscount;

  const paymentHistory = [
    {
      id: 1,
      date: 'Jan 5, 2026',
      method: 'Bank Transfer',
      receipt: 'RCP-2026-001',
      amount: 700000,
      status: 'completed'
    },
    {
      id: 2,
      date: 'Feb 5, 2026',
      method: 'Bank Transfer',
      receipt: 'RCP-2026-002',
      amount: 700000,
      status: 'completed'
    },
    {
      id: 3,
      date: 'Mar 5, 2026',
      method: 'Bank Transfer',
      receipt: 'RCP-2026-003',
      amount: 700000,
      status: 'completed'
    },
    {
      id: 4,
      date: 'Apr 5, 2026',
      method: 'Bank Transfer',
      receipt: 'RCP-2026-004',
      amount: 700000,
      status: 'pending'
    },
    {
      id: 5,
      date: 'May 5, 2026',
      method: 'Pending',
      receipt: 'Receipt Pending',
      amount: 700000,
      status: 'pending'
    },
  ];

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const handlePartPaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    const numValue = parseInt(value) || 0;
    if (numValue <= dueAmount) {
      setPartPaymentAmount(value);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed lg:static lg:translate-x-0 inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out lg:transition-none`}>
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-orange-500 p-1.5 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-black tracking-tighter">afr</span>
                </div>
                <span className="text-xl font-bold text-gray-900">AfrESH Academy</span>
              </div>
              <p className="text-sm text-gray-500 ml-12">Student Portal</p>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              <button 
                onClick={onOpenDashboard || onBack} 
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <BarChart3 className="w-5 h-5" />
                <span>Dashboard</span>
              </button>
              <button 
                onClick={onOpenMyCourses} 
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                <span>My Course</span>
              </button>
              <button 
                onClick={onOpenProgress} 
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <TrendingUp className="w-5 h-5" />
                <span>Progress</span>
              </button>
              <button 
                onClick={onOpenMaterials} 
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FileText className="w-5 h-5" />
                <span>Materials</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#483C5C] text-white rounded-lg">
                <CreditCard className="w-5 h-5" />
                <span>Payments</span>
              </button>
              <button 
                onClick={onOpenProfile} 
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <User className="w-5 h-5" />
                <span>Profile</span>
              </button>
            </nav>
            {onLogout && (
              <div className="p-4 border-t border-gray-200">
                <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-6 pt-6">
            {/* Back Button */}
            <div className="mb-6">
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="rotate-180 w-5 h-5" />
                <span>Back to Dashboard</span>
              </button>
            </div>

            {/* Header Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Payments</h1>
              <p className="text-gray-600">Manage your course fees and payment history</p>
            </div>

            {/* Payment Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Total Fee Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Fee</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalFee)}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Full Stack Web Development</p>
              </div>

              {/* Paid Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Paid</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(paidAmount)}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">{Math.round(paymentProgress)}% of total fee</p>
              </div>

              {/* Due Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Due</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(dueAmount)}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">2 installments remaining</p>
              </div>
            </div>

            {/* Payment Progress */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Payment Progress</h2>
              <p className="text-sm text-gray-600 mb-4">Track your payment milestones</p>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-3">
                <div
                  className="bg-[#483C5C] h-4 rounded-full transition-all duration-300"
                  style={{ width: `${paymentProgress}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700 font-medium">{formatCurrency(paidAmount)} paid</span>
                <span className="text-gray-700 font-medium">{formatCurrency(dueAmount)} remaining</span>
              </div>
            </div>

            {/* Make a Payment Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Make a Payment</h2>
              <p className="text-sm text-gray-600 mb-6">Choose to pay in full or make a part payment</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Full Payment */}
                <div className="border-2 border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Full Payment</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Outstanding Balance:</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(dueAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Savings:</span>
                      <span className="font-semibold text-green-600">₦{fullPaymentDiscount.toLocaleString('en-NG')} discount</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gray-200">
                      <span className="text-lg font-bold text-gray-900">Total to Pay:</span>
                      <span className="text-2xl font-bold text-[#483C5C]">{formatCurrency(fullPaymentTotal)}</span>
                    </div>
                  </div>
                  <button className="w-full bg-[#483C5C] text-white py-3 rounded-lg font-semibold hover:bg-[#3D2F4A] transition-colors">
                    Pay Full Amount
                  </button>
                </div>

                {/* Part Payment */}
                <div className="border-2 border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Part Payment</h3>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Enter Amount (₦)</label>
                      <input
                        type="text"
                        value={partPaymentAmount ? formatCurrency(parseInt(partPaymentAmount)) : ''}
                        onChange={handlePartPaymentChange}
                        placeholder="Enter amount"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Minimum ₦50,000 - Maximum {formatCurrency(dueAmount)}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Remaining Balance:</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(dueAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">After Payment:</span>
                      <span className="font-semibold text-orange-600">
                        {partPaymentAmount ? formatCurrency(remainingAfterPartPayment) : 'Calculated after input'}
                      </span>
                    </div>
                  </div>
                  <button className="w-full bg-white border-2 border-[#483C5C] text-[#483C5C] py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                    Make Part Payment
                  </button>
                </div>
              </div>

              {/* Accepted Payment Methods */}
              <div className="pt-6 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-3">Accepted Payment Methods:</p>
                <div className="flex flex-wrap gap-3">
                  {['Bank Transfer', 'Debit Card', 'USSD', 'Paystack'].map((method) => (
                    <span
                      key={method}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment History */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Payment History</h2>
              <p className="text-sm text-gray-600 mb-6">All your payment transactions</p>
              
              <div className="space-y-4">
                {paymentHistory.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-3 h-3 rounded-full ${
                        payment.status === 'completed' ? 'bg-green-500' : 'bg-orange-500'
                      }`}></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-sm font-medium ${
                            payment.status === 'completed' ? 'text-green-600' : 'text-orange-600'
                          }`}>
                            {payment.status === 'completed' ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {payment.date} • {payment.method} • Receipt: {payment.receipt}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="text-lg font-bold text-gray-900">{formatCurrency(payment.amount)}</span>
                      {payment.status === 'completed' && (
                        <button className="flex items-center gap-2 text-[#483C5C] hover:text-[#3D2F4A] transition-colors text-sm font-medium">
                          <Download className="w-4 h-4" />
                          Download Receipt
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Payments;
