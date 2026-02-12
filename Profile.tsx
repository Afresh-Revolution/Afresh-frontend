import React, { useState } from 'react';
import { 
  BookOpen, User, BarChart3, FileText, CreditCard,
  LogOut, Menu, X, ChevronRight, Edit, Save, Camera,
  Mail, Phone, MapPin, Calendar, Award, Settings, Lock,
  GraduationCap, Download, FileText as FileTextIcon, AlertCircle, TrendingUp
} from 'lucide-react';

interface ProfileProps {
  onBack: () => void;
  onOpenDashboard?: () => void;
  onOpenMyCourses?: () => void;
  onOpenProgress?: () => void;
  onOpenMaterials?: () => void;
  onOpenPayments?: () => void;
  onLogout?: () => void;
  userName?: string;
}

const Profile: React.FC<ProfileProps> = ({ 
  onBack, 
  onOpenDashboard,
  onOpenMyCourses,
  onOpenProgress,
  onOpenMaterials,
  onOpenPayments,
  onLogout,
  userName = 'Student' 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const profileData = {
    fullName: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    address: '123 Main Street, San Francisco, CA 94107',
    studentId: 'TA-2020-001234',
    phone: '+1 (555) 123-4567',
    enrolledCourse: 'Full Stack Web Development',
    enrollmentDate: 'January 5, 2020',
    batch: 'Batch 15 - January 2020',
    courseDuration: '6 Months',
    joinedDate: 'January 5, 2020',
    initials: 'AJ'
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle password update logic here
    setShowPasswordForm(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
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
              <button 
                onClick={onOpenPayments} 
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <CreditCard className="w-5 h-5" />
                <span>Payments</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#483C5C] text-white rounded-lg">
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
              <p className="text-gray-600">Manage your personal information and account settings.</p>
            </div>

            {/* User Header Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-[#483C5C] rounded-full flex items-center justify-center text-white font-bold text-3xl">
                    {profileData.initials}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{profileData.fullName}</h2>
                    <p className="text-gray-600 mb-2">{profileData.enrolledCourse}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>ID: {profileData.studentId}</span>
                      <span>•</span>
                      <span>Joined: {profileData.joinedDate}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 px-6 py-3 bg-[#483C5C] text-white rounded-lg font-semibold hover:bg-[#3D2F4A] transition-colors"
                >
                  <Edit className="w-5 h-5" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>

            {/* Personal Information Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center gap-2 mb-6">
                <User className="w-5 h-5 text-[#483C5C]" />
                <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        defaultValue={profileData.fullName}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 font-medium">{profileData.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Email address</label>
                    {isEditing ? (
                      <input
                        type="email"
                        defaultValue={profileData.email}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 font-medium">{profileData.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Address</label>
                    {isEditing ? (
                      <input
                        type="text"
                        defaultValue={profileData.address}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 font-medium">{profileData.address}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Student ID</label>
                    <p className="text-gray-900 font-medium">{profileData.studentId}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        defaultValue={profileData.phone}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 font-medium">{profileData.phone}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Course Information Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="w-5 h-5 text-[#483C5C]" />
                <h3 className="text-xl font-bold text-gray-900">Course Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Enrolled Course</label>
                    <p className="text-gray-900 font-medium">{profileData.enrolledCourse}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Enrollment Date</label>
                    <p className="text-gray-900 font-medium">{profileData.enrollmentDate}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Batch</label>
                    <p className="text-gray-900 font-medium">{profileData.batch}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Course Duration</label>
                    <p className="text-gray-900 font-medium">{profileData.courseDuration}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Change Password Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-5 h-5 text-[#483C5C]" />
                <h3 className="text-xl font-bold text-gray-900">Change Password</h3>
              </div>
              <p className="text-sm text-gray-600 mb-6">Update your password to keep your account secure.</p>
              
              {showPasswordForm ? (
                <form onSubmit={handleUpdatePassword} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Confirm new password"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#483C5C] text-white rounded-lg font-semibold hover:bg-[#3D2F4A] transition-colors"
                    >
                      Update Password
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowPasswordForm(false);
                        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                      }}
                      className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setShowPasswordForm(true)}
                  className="px-6 py-3 bg-[#483C5C] text-white rounded-lg font-semibold hover:bg-[#3D2F4A] transition-colors"
                >
                  Change Password
                </button>
              )}
            </div>

            {/* Account Actions Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Account Actions</h3>
              <div className="space-y-6">
                {/* Download Certificate */}
                <div className="pb-6 border-b border-gray-200">
                  <button className="flex items-center gap-2 text-[#483C5C] hover:text-[#3D2F4A] transition-colors mb-2">
                    <Download className="w-5 h-5" />
                    <span className="font-semibold">Download Certificate</span>
                  </button>
                  <p className="text-sm text-gray-500 ml-7">Available after course completion (80% progress).</p>
                </div>

                {/* Request Academic Transcript */}
                <div className="pb-6 border-b border-gray-200">
                  <button className="flex items-center gap-2 text-[#483C5C] hover:text-[#3D2F4A] transition-colors mb-2">
                    <FileTextIcon className="w-5 h-5" />
                    <span className="font-semibold">Request Academic Transcript</span>
                  </button>
                  <p className="text-sm text-gray-500 ml-7">Get a detailed report of your performance.</p>
                </div>

                {/* Deactivate Account */}
                <div>
                  <button className="flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors mb-2">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-semibold">Deactivate Account</span>
                  </button>
                  <p className="text-sm text-gray-500 ml-7">Temporarily disable your account access.</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
