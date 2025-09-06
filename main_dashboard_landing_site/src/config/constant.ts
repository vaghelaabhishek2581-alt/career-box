//export const BACKEND_URL = 'http://localhost:6001'
export const BACKEND_URL = 'https://api.careerbox.in'
export const mockPlacementStats = {
  totalPlacements: 850,
  placementRate: 95,
  highestPackage: '45 LPA',
  averagePackage: '12 LPA',
  companiesVisited: 120,
  year: '2023-24'
}
// export const mockBusiness: Business = {
//   id: '1',
//   name: 'Example Business',
//   description: 'A leading business in the industry',
//   logo: '',
//   coverImage: '',
//   type: 'Education',
//   category: 'University',
//   foundedYear: 2010,
//   employeeCount: 500,
//   userCount: 10000,
//   revenue: '$50M',
//   companyRank: '#1',
//   status: 'active',
//   createdAt: '2024-01-01',
//   updatedAt: '2024-01-01',
//   verified: true,
//   ranking: '#1',
//   location: 'New York, USA',
//   establishedYear: 2010,
//   totalCourses: 50,
//   rating: 4.5,
//   website: 'https://example.edu',
//   phone: '+1 234 567 8900',
//   email: 'info@example.edu',
//   socialMedia: {
//     facebook: 'https://facebook.com/example',
//     twitter: 'https://twitter.com/example',
//     linkedin: 'https://linkedin.com/company/example',
//     instagram: 'https://instagram.com/example'
//   }
// }
export const mockTradeMarketInfo = {
  primaryMarket: 'Higher Education Technology',
  businessScale: 'Large Enterprise',
  marketDescription:
    'Leading provider of educational technology solutions and services with a strong presence in both domestic and international markets. Specializing in smart campus solutions, digital learning platforms, and educational infrastructure development.',
  regions: [
    {
      id: '1',
      name: 'South Asia',
      marketShare: 45,
      tradeVolume: '$250M annually',
      keyProducts: [
        'Smart Classroom Solutions',
        'Learning Management Systems',
        'Campus ERP',
        'Digital Library Systems'
      ],
      tradePartners: [
        'Microsoft Education',
        'Cisco Systems',
        'Dell Technologies',
        'Local Education Boards'
      ],
      tradeCertifications: [
        'ISO 9001:2015',
        'ISO 27001',
        'NASSCOM Certification',
        'Quality Council of India'
      ]
    },
    {
      id: '2',
      name: 'Middle East',
      marketShare: 25,
      tradeVolume: '$150M annually',
      keyProducts: [
        'Virtual Labs',
        'Distance Learning Platforms',
        'Smart Assessment Tools',
        'Educational Content Management'
      ],
      tradePartners: [
        'Oracle Education',
        'IBM Education',
        'Regional Universities',
        'Government Education Departments'
      ],
      tradeCertifications: [
        'GCC Quality Mark',
        'Dubai Quality Award',
        'KHDA Certification',
        'Saudi Standards'
      ]
    },
    {
      id: '3',
      name: 'Southeast Asia',
      marketShare: 20,
      tradeVolume: '$120M annually',
      keyProducts: [
        'Mobile Learning Solutions',
        'AI-based Learning Analytics',
        'Student Success Platform',
        'Research Management Systems'
      ],
      tradePartners: [
        'Google Education',
        'AWS Education',
        'Local Tech Partners',
        'Education Ministries'
      ],
      tradeCertifications: [
        'ASEAN Quality Seal',
        'Singapore Quality Class',
        'Malaysia Digital Economy',
        'Thailand Digital Standard'
      ]
    }
  ]
}
export const mockQualityPolicy = {
  statement:
    'We are committed to delivering excellence in education through continuous improvement, innovation, and adherence to international quality standards. Our quality policy ensures the highest standards of academic delivery, research output, and student development.',
  objectives: [
    'Maintain 95%+ student satisfaction rate',
    'Achieve 100% compliance with accreditation standards',
    'Implement innovative teaching methodologies',
    'Foster research excellence',
    'Enhance industry partnerships',
    'Ensure sustainable campus operations'
  ]
}
export const mockContactInfo = {
  phone: '+91 79 1234 5678',
  email: 'info@example.com',
  address:
    'A-101, Aryan City Flat, Opp. Nirman Homes, New S.G. Road, Gota, Ahmedabad, Gujarat 382481',
  website: 'www.example.com',
  socialMedia: {
    facebook: 'https://facebook.com/example',
    twitter: 'https://twitter.com/example',
    linkedin: 'https://linkedin.com/company/example',
    instagram: 'https://instagram.com/example',
    whatsapp: 'https://wa.me/917912345678'
  }
}
// {/* Pagination */}
// {course.cutOffs.length > 0 && (
//     <div>
//       <button
//         onClick={() => toggleCutoffs(course.id)}
//         className="flex items-center gap-2 text-blue-600"
//       >
//         {expandedCutoffs.includes(course.id) ? (
//           <FaEyeSlash />
//         ) : (
//           <FaEye />
//         )}
//         {expandedCutoffs.includes(course.id)
//           ? "Hide Cut-offs"
//           : "View Cut-offs"}
//       </button>
//       {expandedCutoffs.includes(course.id) && (
//         <div className="mt-2 space-y-2">
//           {course.cutOffs.map((cutoff) => (
//             <div
//               key={`${cutoff.year}-${cutoff.round}`}
//               className="p-2 bg-gray-50 rounded"
//             >
//               <p>{`${cutoff.year} - ${cutoff.round}`}</p>
//               <p className="text-sm">
//                 Gen: {cutoff.general}, OBC: {cutoff.obc}, SC:{" "}
//                 {cutoff.sc}, ST: {cutoff.st}, EWS: {cutoff.ews},
//                 PWD: {cutoff.pwd}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )}
