import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Filters: React.FC = () => {
  const { t } = useLanguage();
  const [courseType, setCourseType] = useState('all');
  const [time, setTime] = useState('all');
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');

  return (
    <section id="kurse" className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Course Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('filters.courseType')}
              </label>
              <div className="relative">
                <select
                  value={courseType}
                  onChange={(e) => setCourseType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="all">{t('filters.courseTypeOptions.all')}</option>
                  <option value="integration">{t('filters.courseTypeOptions.integration')}</option>
                  <option value="alphabetization">{t('filters.courseTypeOptions.alphabetization')}</option>
                  <option value="vocationalB2">{t('filters.courseTypeOptions.vocationalB2')}</option>
                </select>
              </div>
            </div>

            {/* Time Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('filters.time')}
              </label>
              <div className="relative">
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="all">{t('filters.timeOptions.all')}</option>
                  <option value="morning">{t('filters.timeOptions.morning')}</option>
                  <option value="afternoon">{t('filters.timeOptions.afternoon')}</option>
                  <option value="evening">{t('filters.timeOptions.evening')}</option>
                  <option value="online">{t('filters.timeOptions.online')}</option>
                </select>
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('filters.status')}
              </label>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="all">{t('filters.statusOptions.all')}</option>
                  <option value="startingSoon">{t('filters.statusOptions.startingSoon')}</option>
                  <option value="planned">{t('filters.statusOptions.planned')}</option>
                </select>
              </div>
            </div>

            {/* Search Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('filters.searchPlaceholder')}
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('filters.searchPlaceholder')}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Filters;
