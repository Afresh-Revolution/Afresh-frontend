import React, { useState } from 'react';
import { 
  BookOpen, User, CreditCard, FileText, BarChart3, 
  LogOut, Menu, X, ChevronRight, PlayCircle, Clock,
  Award, TrendingUp, Calendar, Bell, Settings
} from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
  onOpenMyCourses: () => void;
  onOpenMaterials: () => void;
  onOpenPayments: () => void;
  onOpenProfile: () => void;
  userName?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout, onOpenMyCourses, onOpenMaterials, onOpenPayments, onOpenProfile, userName = 'Student' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const stats = [
    { label: 'Courses Enrolled', value: '12', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Completed', value: '8', icon: Award, color: 'bg-green-500' },
    { label: 'In Progress', value: '4', icon: TrendingUp, color: 'bg-orange-500' },
    { label: 'Certificates', value: '5', icon: Award, color: 'bg-purple-500' },
  ];

  const recentCourses = [
    { id: 1, title: 'Complete Web Development', progress: 75, instructor: 'John Doe', thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop' },
    { id: 2, title: 'UI/UX Design Masterclass', progress: 45, instructor: 'Jane Smith', thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop' },
    { id: 3, title: 'Data Science Fundamentals', progress: 30, instructor: 'Mike Johnson', thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Web Development Workshop', date: '2024-01-15', time: '10:00 AM' },
    { id: 2, title: 'UI/UX Design Review', date: '2024-01-18', time: '2:00 PM' },
    { id: 3, title: 'Project Submission', date: '2024-01-20', time: '11:59 PM' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-gray-600 hover:text-gray-900"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 p-1.5 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-black tracking-tighter">afr</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">AfRESH</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-gray-600 hover:text-gray-900">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            <button className="text-gray-600 hover:text-gray-900">
              <Settings className="w-6 h-6" />
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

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
              <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[#483C5C] text-white rounded-lg">
                <BarChart3 className="w-5 h-5" />
                <span>Dashboard</span>
              </a>
              <button onClick={onOpenMyCourses} className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <BookOpen className="w-5 h-5" />
                <span>My Courses</span>
              </button>
              <button onClick={onOpenMaterials} className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <FileText className="w-5 h-5" />
                <span>Materials</span>
              </button>
              <button onClick={onOpenPayments} className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <CreditCard className="w-5 h-5" />
                <span>Payments</span>
              </button>
              <button onClick={onOpenProfile} className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <User className="w-5 h-5" />
                <span>Profile</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-6">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {userName}!</h1>
              <p className="text-gray-600">Continue your learning journey</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`${stat.color} p-3 rounded-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Courses */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Recent Courses</h2>
                    <a href="#" className="text-[#483C5C] hover:text-[#3D2F4A] text-sm font-medium flex items-center gap-1">
                      View All
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="space-y-4">
                    {recentCourses.map((course) => (
                      <div key={course.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{course.title}</h3>
                          <p className="text-sm text-gray-600 mb-3">Instructor: {course.instructor}</p>
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-gray-600">Progress</span>
                                <span className="text-xs font-medium text-gray-900">{course.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-[#483C5C] h-2 rounded-full"
                                  style={{ width: `${course.progress}%` }}
                                ></div>
                              </div>
                            </div>
                            <button className="p-2 bg-[#483C5C] text-white rounded-lg hover:bg-[#3D2F4A] transition-colors">
                              <PlayCircle className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Upcoming Events */}
              <div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Upcoming Events</h2>
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="p-4 border border-gray-200 rounded-lg">
                        <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{event.date} at {event.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

