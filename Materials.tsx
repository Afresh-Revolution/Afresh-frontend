import React, { useState } from 'react';
import { 
  BookOpen, User, BarChart3, FileText, CreditCard,
  LogOut, Menu, X, ChevronRight, Download, Folder,
  File, Video, Image, Search, Filter
} from 'lucide-react';

interface MaterialsProps {
  onBack: () => void;
  onOpenDashboard?: () => void;
  onOpenMyCourses?: () => void;
  onOpenPayments?: () => void;
  onOpenProfile?: () => void;
  onLogout?: () => void;
  userName?: string;
}

const Materials: React.FC<MaterialsProps> = ({ 
  onBack, 
  onOpenDashboard,
  onOpenMyCourses,
  onOpenPayments,
  onOpenProfile,
  onLogout,
  userName = 'Student' 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const courses = [
    { id: 1, name: 'Complete Web Development' },
    { id: 2, name: 'UI/UX Design Masterclass' },
    { id: 3, name: 'Data Science Fundamentals' },
  ];

  const materials = [
    {
      id: 1,
      courseId: 1,
      title: 'Introduction to HTML',
      type: 'pdf',
      size: '2.5 MB',
      date: '2024-01-10',
      icon: File
    },
    {
      id: 2,
      courseId: 1,
      title: 'CSS Fundamentals Video',
      type: 'video',
      size: '125 MB',
      date: '2024-01-12',
      icon: Video
    },
    {
      id: 3,
      courseId: 1,
      title: 'JavaScript Cheat Sheet',
      type: 'pdf',
      size: '1.2 MB',
      date: '2024-01-15',
      icon: File
    },
    {
      id: 4,
      courseId: 2,
      title: 'Design Principles Guide',
      type: 'pdf',
      size: '3.1 MB',
      date: '2024-01-08',
      icon: File
    },
    {
      id: 5,
      courseId: 2,
      title: 'Color Theory Reference',
      type: 'image',
      size: '5.8 MB',
      date: '2024-01-09',
      icon: Image
    },
    {
      id: 6,
      courseId: 3,
      title: 'Python Basics Tutorial',
      type: 'video',
      size: '98 MB',
      date: '2024-01-11',
      icon: Video
    },
    {
      id: 7,
      courseId: 3,
      title: 'Data Analysis Workbook',
      type: 'pdf',
      size: '4.2 MB',
      date: '2024-01-13',
      icon: File
    },
  ];

  const filteredMaterials = selectedCourse
    ? materials.filter(m => m.courseId === parseInt(selectedCourse))
    : materials;

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pdf': return 'bg-red-100 text-red-600';
      case 'video': return 'bg-blue-100 text-blue-600';
      case 'image': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed lg:static lg:translate-x-0 inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out lg:transition-none`}>
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#483C5C] rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{userName}</h3>
                  <p className="text-sm text-gray-500">Student</p>
                </div>
              </div>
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
                <span>My Courses</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#483C5C] text-white rounded-lg">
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Materials</h1>
              <p className="text-gray-600">Download and access all your course materials</p>
            </div>

            {/* Search and Filter */}
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search materials..."
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                />
              </div>
              <select
                value={selectedCourse || ''}
                onChange={(e) => setSelectedCourse(e.target.value || null)}
                className="px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
              >
                <option value="">All Courses</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id.toString()}>{course.name}</option>
                ))}
              </select>
            </div>

            {/* Materials List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="divide-y divide-gray-200">
                {filteredMaterials.map((material) => {
                  const Icon = material.icon;
                  const courseName = courses.find(c => c.id === material.courseId)?.name || 'Unknown Course';
                  return (
                    <div key={material.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className={`p-3 rounded-lg ${getTypeColor(material.type)}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{material.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>{courseName}</span>
                              <span>•</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(material.type)}`}>
                                {material.type.toUpperCase()}
                              </span>
                              <span>•</span>
                              <span>{material.size}</span>
                              <span>•</span>
                              <span>{material.date}</span>
                            </div>
                          </div>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-[#483C5C] text-white rounded-lg hover:bg-[#3D2F4A] transition-colors">
                          <Download className="w-5 h-5" />
                          <span className="hidden md:inline">Download</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Materials;

