'use client';

import React from 'react';
import { Doughnut } from 'react-chartjs-2';

const enrollmentData = {
  labels: ['Web Dev', 'Data Science', 'Digital Marketing', 'UI/UX', 'Cloud Computing'],
  datasets: [
    {
      label: 'Enrollments',
      data: [65, 45, 38, 24, 18],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(99, 102, 241, 0.8)',
        'rgba(236, 72, 153, 0.8)',
      ],
    },
  ],
};

export default function CourseEnrollments() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Course Enrollments</h2>
      <Doughnut
        data={enrollmentData}
        options={{
          responsive: true,
          plugins: {
            legend: {
              position: 'right' as const,
            },
          },
        }}
      />
    </div>
  );
} 