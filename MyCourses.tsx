import React, { useState } from 'react';
import { 
  BookOpen, User, BarChart3, FileText, CreditCard,
  LogOut, Menu, X, ChevronRight, PlayCircle, Clock,
  Award, CheckCircle2, Search, Filter, Download, TrendingUp
} from 'lucide-react';

interface MyCoursesProps {
  onBack: () => void;
  onOpenDashboard?: () => void;
  onOpenMaterials?: () => void;
  onOpenPayments?: () => void;
  onOpenProfile?: () => void;
  onLogout?: () => void;
  userName?: string;
}

const MyCourses: React.FC<MyCoursesProps> = ({ 
  onBack, 
  onOpenDashboard,
  onOpenMaterials,
  onOpenPayments,
  onOpenProfile,
  onLogout,
  userName = 'Student' 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'in-progress' | 'completed'>('all');

  const allCourses = [
    { 
      id: 1, 
      title: 'Complete Web Development', 
      progress: 75, 
      instructor: 'John Doe', 
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
      status: 'in-progress',
      lessons: 24,
      completedLessons: 18,
      duration: '12 weeks'
    },
    { 
      id: 2, 
      title: 'UI/UX Design Masterclass', 
      progress: 45, 
      instructor: 'Jane Smith', 
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
      status: 'in-progress',
      lessons: 20,
      completedLessons: 9,
      duration: '10 weeks'
    },
    { 
      id: 3, 
      title: 'Data Science Fundamentals', 
      progress: 30, 
      instructor: 'Mike Johnson', 
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      status: 'in-progress',
      lessons: 18,
      completedLessons: 5,
      duration: '8 weeks'
    },
    { 
      id: 4, 
      title: 'Graphic Design Basics', 
      progress: 100, 
      instructor: 'Sarah Williams', 
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
      status: 'completed',
      lessons: 15,
      completedLessons: 15,
      duration: '6 weeks'
    },
    { 
      id: 5, 
      title: 'Digital Marketing', 
      progress: 100, 
      instructor: 'David Brown', 
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      status: 'completed',
      lessons: 12,
      completedLessons: 12,
      duration: '4 weeks'
    },
  ];

  const filteredCourses = activeTab === 'all' 
    ? allCourses 
    : activeTab === 'in-progress'
    ? allCourses.filter(c => c.status === 'in-progress')
    : allCourses.filter(c => c.status === 'completed');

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
              <a href="#" onClick={onBack} className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <BarChart3 className="w-5 h-5" />
                <span>Dashboard</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[#483C5C] text-white rounded-lg">
                <BookOpen className="w-5 h-5" />
                <span>My Courses</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <FileText className="w-5 h-5" />
                <span>Materials</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <CreditCard className="w-5 h-5" />
                <span>Payments</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <User className="w-5 h-5" />
                <span>Profile</span>
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-6">
            {/* Header Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Courses</h1>
              <p className="text-gray-600">Continue learning and track your progress</p>
            </div>

            {/* Search and Filter */}
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483C5C] focus:border-transparent"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="w-5 h-5" />
                <span>Filter</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="mb-6 flex gap-4 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('all')}
                className={`pb-4 px-2 font-medium transition-colors ${
                  activeTab === 'all'
                    ? 'text-[#483C5C] border-b-2 border-[#483C5C]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All Courses ({allCourses.length})
              </button>
              <button
                onClick={() => setActiveTab('in-progress')}
                className={`pb-4 px-2 font-medium transition-colors ${
                  activeTab === 'in-progress'
                    ? 'text-[#483C5C] border-b-2 border-[#483C5C]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                In Progress ({allCourses.filter(c => c.status === 'in-progress').length})
              </button>
              <button
                onClick={() => setActiveTab('completed')}
                className={`pb-4 px-2 font-medium transition-colors ${
                  activeTab === 'completed'
                    ? 'text-[#483C5C] border-b-2 border-[#483C5C]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Completed ({allCourses.filter(c => c.status === 'completed').length})
              </button>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    {course.status === 'completed' && (
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        Completed
                      </div>
                    )}
                    {course.status === 'in-progress' && (
                      <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        In Progress
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">{course.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">Instructor: {course.instructor}</p>
                    
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Progress</span>
                        <span className="text-xs font-medium text-gray-900">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            course.status === 'completed' ? 'bg-green-500' : 'bg-[#483C5C]'
                          }`}
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      <span>{course.completedLessons}/{course.lessons} lessons</span>
                    </div>

                    <button className="w-full bg-[#483C5C] text-white py-2.5 rounded-lg font-semibold hover:bg-[#3D2F4A] transition-colors flex items-center justify-center gap-2">
                      <PlayCircle className="w-5 h-5" />
                      {course.status === 'completed' ? 'Review Course' : 'Continue Learning'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyCourses;

