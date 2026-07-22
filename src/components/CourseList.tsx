import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { courses } from '../data/courses';

const CourseList: React.FC = () => {
  const { t } = useLanguage();

  // In a real app, these would come from filters state
  // For now, we'll display all courses
  
  // Format date for display
  const formatDate = (dateString: string): string => {
    const [day, month, year] = dateString.split('.');
    return `${day}.${month}.${year}`;
  };

  return (
    <section id="kurseliste" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {courses.map((course) => (
            <div key={course.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">
                      {course.courseNumber} {course.courseTitle}
                    </h2>
                    <p className="text-sm text-gray-500 mb-2">
                      {course.additionalInfo ? `${course.additionalInfo} · ` : ''}
                      {t('course.category')}: {course.category}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">
                        {t('course.schedule')}: {course.schedule}
                      </span>
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                        {t('course.weeklyHours')}: {course.weeklyHours}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:text-right">
                    {/* Status badge */}
                    <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
                      {t('courseStatus.presence')}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {formatDate(course.startDate)} - {formatDate(course.endDate)}
                    </p>
                    <p className="text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M6 6h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" />
                      </svg>
                      {course.days}
                    </p>
                    <p className="text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M6 6h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" />
                      </svg>
                      {course.time}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M6 6h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" />
                      </svg>
                      {t('course.teacher')}: {course.teacher}
                    </p>
                    <p className="text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M6 6h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" />
                      </svg>
                      {t('course.room')}: {course.room}
                    </p>
                    <p className="text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M6 6h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" />
                      </svg>
                      {t('course.format')}: {course.format}
                    </p>
                    <p className="text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M6 6h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" />
                      </svg>
                      {t('course.location')}: {course.location}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* CTA Button */}
              <div className="px-6 py-4">
                <button 
                  onClick={() => {
                    // In a real implementation, this would scroll to the form and select the course
                    alert(`Scroll to form and select ${course.courseTitle}`);
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition-colors"
                >
                  {t('courseCta')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseList;
