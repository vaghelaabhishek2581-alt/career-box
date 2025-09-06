// "use client";
// import {
//   AboutSection,
//   AwardsSection,
//   BusinessDetailsSection,
//   ContactSection,
//   CoursesSection,
//   EventsSection,
//   FacilitiesSection,
//   HighlightsSection,
//   JobsSection,
//   LocationsSection,
//   PlacementsSection,
//   ProductsSection,
//   QualitySection,
//   QuickLinksSection,
//   RankingsSection,
//   ReviewsSection,
//   ScholarshipsSection,
//   ServicesSection,
//   TradeMarketsSection,
// } from "@/components/business/profile";
// import ListingSection from "@/components/business/profile/ListingSection";
// import type { Product } from "@/components/business/profile/ProductsSection";
// import ClientOnly from "@/components/common/ClientOnly";
// import MainHeader from "@/components/ui/main-title";
// import UserHeader from "@/components/user/UserHeader";
// import axiosInstance from "@/store/axiosInstance";
// import {
//   Business,
//   Course,
//   Event,
//   Faculty,
//   Job,
//   Service,
//   TabType,
// } from "@/types/business";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { useEffect, useState } from "react";
// import { FaStar } from "react-icons/fa";
// const BusinessProfilePage = () => {
//   const [activeTab, setActiveTab] = useState<TabType>("about");
//   const [courses, SetCourses] = useState<Course[]>([]);
//   const [products, SetProducts] = useState<Product[]>([]);
//   const [faculties, SetFaculty] = useState<Faculty[]>([]);
//   const [awardss, SetAwards] = useState<any[]>([]);
//   const [addresss, SetAddress] = useState<any[]>([]);
//   const [facilities, SetFacilities] = useState<any[]>([]);
//   const [rankings, SetRankings] = useState<any[]>([]);
//   const [recruiters, SetRecruiters] = useState<any[]>([]);
//   const [memberships, SetMemberships] = useState<any[]>([]);
//   const [reviews, SetReviews] = useState<any[]>([]);
//   const [scholarships, SetScholarships] = useState<any[]>([]);
//   const [infrastructure, SetInfrastructure] = useState<any[]>([]);
//   const [matrics, SetMatrics] = useState<any[]>([]);
//   const [certification, SetCertification] = useState<any[]>([]);
//   const [compilation, SetCompilation] = useState<any[]>([]);
//   const [service, SetService] = useState<Service[]>([]);
//   const [job, SetJob] = useState<Job[]>([]);
//   const [event, SetEvent] = useState<Event[]>([]);
//   const [highlights, SetHighlights] = useState<any[]>([]);
//   const [rank, SetRank] = useState<any[]>([]);
//   const [key, SetKey] = useState<any[]>([]);
//   const [organizationProfile, setOrganizationProfile] = useState();
//   const param = useParams();
//   useEffect(() => {
//     const fetchCourses = async () => {
//       try {
//         const response = await fetch(`/api/business/courses`);
//         const data = await response.json();
//         SetCourses(data);
//       } catch (error) {
//         console.error("Error fetching courses:", error);
//       }
//     };
//     fetchCourses();
//     const fetchProducts = async () => {
//       try {
//         const response = await fetch(`/api/business/products`);
//         const data = await response.json();
//         SetProducts(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchProducts();
//     const fetchFaculty = async () => {
//       try {
//         const response = await fetch(`/api/business/faculty`);
//         const data = await response.json();
//         SetFaculty(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchFaculty();
//     const fetchAwards = async () => {
//       try {
//         const response = await fetch("/api/business/awards");
//         const data = await response.json();
//         SetAwards(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchAwards();
//     const fetchAddress = async () => {
//       try {
//         const response = await fetch(`/api/business/address`);
//         const data = await response.json();
//         SetAddress(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchAddress();
//     const fetchFacilities = async () => {
//       try {
//         const response = await fetch(`/api/business/facilities`);
//         const data = await response.json();
//         SetFacilities(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchFacilities();
//     const fetchRankings = async () => {
//       try {
//         const response = await fetch(`/api/business/rankings`);
//         const data = await response.json();
//         SetRankings(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchRankings();
//     const fetchRecruiters = async () => {
//       try {
//         const response = await fetch(`/api/business/recruiters`);
//         const data = await response.json();
//         SetRecruiters(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchRecruiters();
//     const fetchMemberships = async () => {
//       try {
//         const response = await fetch(`/api/business/memberships`);
//         const data = await response.json();
//         SetMemberships(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchMemberships();
//     const fetchReviews = async () => {
//       try {
//         const response = await fetch(`/api/business/reviews`);
//         const data = await response.json();
//         SetReviews(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchReviews();
//     const fetchScholarships = async () => {
//       try {
//         const response = await fetch(`/api/business/scholarships`);
//         const data = await response.json();
//         SetScholarships(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchScholarships();
//     const fetchInfrastructure = async () => {
//       try {
//         const response = await fetch(`/api/business/infrastructure`);
//         const data = await response.json();
//         SetInfrastructure(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchInfrastructure();
//     const fetchMatrics = async () => {
//       try {
//         const response = await fetch(`/api/business/matrics`);
//         const data = await response.json();
//         SetMatrics(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchMatrics();
//     const fetchCertification = async () => {
//       try {
//         const response = await fetch(`/api/business/certifications`);
//         const data = await response.json();
//         SetCertification(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchCertification();
//     const fetchCompilation = async () => {
//       try {
//         const response = await fetch(`/api/business/compilations`);
//         const data = await response.json();
//         SetCompilation(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchCompilation();
//     const fetchService = async () => {
//       try {
//         const response = await fetch(`/api/business/services`);
//         const data = await response.json();
//         SetService(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchService();
//     const fetchJob = async () => {
//       try {
//         const response = await fetch(`/api/business/jobs`);
//         const data = await response.json();
//         SetJob(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchJob();
//     const fetchEvent = async () => {
//       try {
//         const response = await fetch(`/api/business/events`);
//         const data = await response.json();
//         SetEvent(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchEvent();
//     const fetchHighlight = async () => {
//       try {
//         const response = await fetch(`/api/business/highlights`);
//         const data = await response.json();
//         SetHighlights(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchHighlight();
//     const fetchRank = async () => {
//       try {
//         const response = await fetch(`/api/business/rank`);
//         const data = await response.json();
//         SetRank(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchRank();
//     const fetchKey = async () => {
//       try {
//         const response = await fetch(`/api/business/key`);
//         const data = await response.json();
//         SetKey(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchKey();
//     const fetchOrganizationProfile = async () => {
//       try {
//         const response = await axiosInstance.get(
//           `/api/organization/getOragnizationProfile/${param}`
//         );
//         console.log(response);
//         const data = await response.json();
//         SetKey(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };
//     fetchOrganizationProfile();
//   }, [param]);
//   const handleTabChange = (tab: TabType) => {
//     setActiveTab(tab);
//   };
//   // Mock data
//   const mockBusiness: Business = {
//     id: "1",
//     name: "Example Business",
//     description: "A leading business in the industry",
//     logo: "",
//     coverImage: "",
//     type: "Education",
//     category: "University",
//     foundedYear: 2010,
//     employeeCount: 500,
//     userCount: 10000,
//     revenue: "$50M",
//     companyRank: "#1",
//     status: "active",
//     createdAt: "2024-01-01",
//     updatedAt: "2024-01-01",
//     verified: true,
//     ranking: "#1",
//     location: "New York, USA",
//     establishedYear: 2010,
//     totalCourses: 50,
//     rating: 4.5,
//     website: "https://example.edu",
//     phone: "+1 234 567 8900",
//     email: "info@example.edu",
//     socialMedia: {
//       facebook: "https://facebook.com/example",
//       twitter: "https://twitter.com/example",
//       linkedin: "https://linkedin.com/company/example",
//       instagram: "https://instagram.com/example",
//     },
//   };
//   const mockPlacementStats = {
//     totalPlacements: 850,
//     placementRate: 95,
//     highestPackage: "45 LPA",
//     averagePackage: "12 LPA",
//     companiesVisited: 120,
//     year: "2023-24",
//   };
//   const ratingCounts = {
//     5: 320,
//     4: 39,
//     3: 8,
//     2: 2,
//     1: 0,
//   };
//   const mockTradeMarketInfo = {
//     primaryMarket: "Higher Education Technology",
//     businessScale: "Large Enterprise",
//     marketDescription:
//       "Leading provider of educational technology solutions and services with a strong presence in both domestic and international markets. Specializing in smart campus solutions, digital learning platforms, and educational infrastructure development.",
//     regions: [
//       {
//         id: "1",
//         name: "South Asia",
//         marketShare: 45,
//         tradeVolume: "$250M annually",
//         keyProducts: [
//           "Smart Classroom Solutions",
//           "Learning Management Systems",
//           "Campus ERP",
//           "Digital Library Systems",
//         ],
//         tradePartners: [
//           "Microsoft Education",
//           "Cisco Systems",
//           "Dell Technologies",
//           "Local Education Boards",
//         ],
//         tradeCertifications: [
//           "ISO 9001:2015",
//           "ISO 27001",
//           "NASSCOM Certification",
//           "Quality Council of India",
//         ],
//       },
//       {
//         id: "2",
//         name: "Middle East",
//         marketShare: 25,
//         tradeVolume: "$150M annually",
//         keyProducts: [
//           "Virtual Labs",
//           "Distance Learning Platforms",
//           "Smart Assessment Tools",
//           "Educational Content Management",
//         ],
//         tradePartners: [
//           "Oracle Education",
//           "IBM Education",
//           "Regional Universities",
//           "Government Education Departments",
//         ],
//         tradeCertifications: [
//           "GCC Quality Mark",
//           "Dubai Quality Award",
//           "KHDA Certification",
//           "Saudi Standards",
//         ],
//       },
//       {
//         id: "3",
//         name: "Southeast Asia",
//         marketShare: 20,
//         tradeVolume: "$120M annually",
//         keyProducts: [
//           "Mobile Learning Solutions",
//           "AI-based Learning Analytics",
//           "Student Success Platform",
//           "Research Management Systems",
//         ],
//         tradePartners: [
//           "Google Education",
//           "AWS Education",
//           "Local Tech Partners",
//           "Education Ministries",
//         ],
//         tradeCertifications: [
//           "ASEAN Quality Seal",
//           "Singapore Quality Class",
//           "Malaysia Digital Economy",
//           "Thailand Digital Standard",
//         ],
//       },
//     ],
//   };
//   const mockQualityPolicy = {
//     statement:
//       "We are committed to delivering excellence in education through continuous improvement, innovation, and adherence to international quality standards. Our quality policy ensures the highest standards of academic delivery, research output, and student development.",
//     objectives: [
//       "Maintain 95%+ student satisfaction rate",
//       "Achieve 100% compliance with accreditation standards",
//       "Implement innovative teaching methodologies",
//       "Foster research excellence",
//       "Enhance industry partnerships",
//       "Ensure sustainable campus operations",
//     ],
//   };
//   const mockContactInfo = {
//     phone: "+91 79 1234 5678",
//     email: "info@example.com",
//     address:
//       "A-101, Aryan City Flat, Opp. Nirman Homes, New S.G. Road, Gota, Ahmedabad, Gujarat 382481",
//     website: "www.example.com",
//     socialMedia: {
//       facebook: "https://facebook.com/example",
//       twitter: "https://twitter.com/example",
//       linkedin: "https://linkedin.com/company/example",
//       instagram: "https://instagram.com/example",
//       whatsapp: "https://wa.me/917912345678",
//     },
//   };
//   const renderHomeContent = () => (
//     <div className="space-y-8">
//       {/* Highlights Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <MainHeader klass="cardHeading" title="Highlights"></MainHeader>
//         {highlights.map((item, index) => (
//           <div
//             key={index}
//             className="flex items-center gap-4 border-[1px] p-[20px] rounded-[10px] cardStyle"
//           >
//             <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
//               {item.icon}
//             </div>
//             <div>
//               <h3 className="font-normal text-blue-600">{item.name}</h3>
//               <p className="text-sm text-blue-600">{item.grade}</p>
//             </div>
//           </div>
//         ))}
//       </section>
//       {/* About Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <MainHeader klass="cardHeading" title="About"></MainHeader>

//         <div className="prose max-w-none">
//           <p className="text-gray-600">
//             Karnavati University is a private institution which was established
//             in 2017. Karnavati University comprises six constituent colleges
//             that include the Unitedworld Institute of Design, Unitedworld School
//             of Business, Unitedworld School of Liberal Arts & Mass
//             Communication, Unitedworld School of Law, Unitedworld School of
//             Computational Intelligence, and Karnavati School of Dentistry.
//           </p>
//           <p className="text-gray-600">
//             Karnavati University offers a variety of undergraduate,
//             postgraduate, and doctoral programmes in several disciplines. The
//             university is committed to providing quality education and fostering
//             innovation and research.
//           </p>
//         </div>
//       </section>
//       {/* Rankings & Facilities Section */}
//       {/* <section className="cardStyle p-[30px] space-y-4">
//         <div className="flex justify-between items-center mb-4">
//           <MainHeader klass="cardHeading" title="Rankings & Facilities"></MainHeader>
//           <Link href="/business/profile?tab=about" className="text-blue-600 hover:text-blue-700 font-medium">
//             View More
//           </Link>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="space-y-4">
//             <MainHeader klass='font-normal' title="Rankings"></MainHeader>
//             <ul className="space-y-2">
//               {
//                 rank.map((item, index) => (
//                   <li key={index} className="flex items-center gap-2">
//                     <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
//                     <span className="text-gray-600">{item.name}</span>
//                   </li>
//                 ))
//               }
//             </ul>
//           </div>
//           <div className="space-y-4">
//             <MainHeader klass="cardHeading" title="Key Facilities"></MainHeader>
//             <ul className="space-y-2">
//               {
//                 key.map((item, index) => (
//                   <li key={index} className="flex items-center gap-2">
//                     <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
//                     <span className="text-gray-600">{item.name}</span>
//                   </li>
//                 ))
//               }
//             </ul>
//           </div>
//         </div>
//       </section> */}
//       {/* Popular Courses Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-medium text-blue-500 flex items-center">
//             Popular Courses
//           </h2>
//           <Link
//             href="/business/profile?tab=courses"
//             className="text-blue-600 hover:text-blue-700 font-medium"
//           >
//             View All
//           </Link>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
//           {courses.map((course) => (
//             <div
//               key={course.id}
//               className="bg-gray-50 rounded-xl p-4 space-y-3 cardStyle"
//             >
//               <h3 className="font-normal text-[18px] leading-tight text-blue-500">
//                 {course.name}
//               </h3>
//               <p className="text-[16px] text-gray-600 mt-1">
//                 {course.duration}
//               </p>
//               <div className="mt-2 flex items-center gap-2">
//                 <FaStar className="w-4 h-4 text-yellow-400" />
//                 <span className="text-[16px] text-gray-600">
//                   {course.rating}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* Featured Products Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <div className="flex justify-between items-center mb-4">
//           <MainHeader
//             klass="cardHeading"
//             title="Featured Products"
//           ></MainHeader>
//           <Link
//             href="/business/profile?tab=products"
//             className="text-blue-600 hover:text-blue-700 font-medium"
//           >
//             View All
//           </Link>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {products.map((product) => (
//             <div
//               key={product.id}
//               className="bg-gray-50 rounded-xl p-4 cardStyle"
//             >
//               <h3 className="font-normal text-[18px] leading-tight text-blue-500">
//                 {product.name}
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">
//                 {product.description}
//               </p>
//               <div className="mt-2 text-blue-600 font-medium">
//                 ₹{product.price.current}
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* Our Services Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <div className="flex justify-between items-center mb-4">
//           <MainHeader klass="cardHeading" title="Our Services"></MainHeader>
//           <Link
//             href="/business/profile?tab=services"
//             className="text-blue-600 hover:text-blue-700 font-medium"
//           >
//             View All
//           </Link>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {service.slice(0, 3).map((service) => (
//             <div
//               key={service.id}
//               className="bg-gray-50 rounded-xl p-4 cardStyle"
//             >
//               <h3 className="font-normal text-[18px] leading-tight text-blue-500">
//                 {service.name}
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">
//                 {service.description}
//               </p>
//               <div className="mt-2 text-blue-600 font-medium">
//                 ₹{service.price.amount}
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* Latest Jobs Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <div className="flex justify-between items-center mb-4">
//           <MainHeader klass="cardHeading" title="Latest Jobs"></MainHeader>
//           <Link
//             href="/business/profile?tab=jobs"
//             className="text-blue-600 hover:text-blue-700 font-medium"
//           >
//             View All
//           </Link>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {job.map((job) => (
//             <div key={job.id} className="bg-gray-50 rounded-xl p-4 cardStyle">
//               <h3 className="font-normal text-[18px] leading-tight text-blue-500">
//                 {job.title}
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">{job.department}</p>
//               <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
//                 <span>{job.location}</span>
//                 <span>•</span>
//                 <span>{job.type}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* Upcoming Events Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <div className="flex justify-between items-center mb-4">
//           <MainHeader klass="cardHeading" title="Upcoming Events"></MainHeader>
//           <Link
//             href="/business/profile?tab=events"
//             className="text-blue-600 hover:text-blue-700 font-medium"
//           >
//             View All
//           </Link>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {event.slice(0, 3).map((event) => (
//             <div
//               key={event.id}
//               className="bg-gray-50 rounded-xl p-4 cardStyle space-y-[10px]"
//             >
//               <h3 className="font-normal text-[18px] leading-tight text-blue-500">
//                 {event.name}
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">{event.date}</p>
//               <div className="text-[14px] text-gray-600">
//                 <span>{event.time}, </span>
//                 <span>{event.venue}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* Our Faculty Section */}
//       <section className="cardStyle p-[30px] space-y-4">
//         <div className="flex justify-between items-center mb-4">
//           <MainHeader klass="cardHeading" title="Our Faculty"></MainHeader>
//           <Link
//             href="/business/profile?tab=faculty"
//             className="text-blue-600 hover:text-blue-700 font-medium"
//           >
//             View All
//           </Link>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {faculties.slice(0, 4).map((faculty) => (
//             <div
//               key={faculty.id}
//               className="bg-gray-50 rounded-xl p-4 text-center cardStyle"
//             >
//               <div className="relative w-[80px] mx-auto mb-3">
//                 <img
//                   src={
//                     faculty.image
//                       ? faculty.image
//                       : "/images/avatars/no-avatar.svg"
//                   }
//                   className="rounded-full object-cover"
//                   alt=""
//                 />
//               </div>
//               <h3 className="font-normal text-[18px] leading-tight text-blue-500 mb-[1px]">
//                 {faculty.name}
//               </h3>
//               <p className="text-sm text-gray-600 mb-[15px]">
//                 {faculty.designation}
//               </p>
//               <p className="text-sm text-gray-600">{faculty.department}</p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
//   const renderContent = () => {
//     switch (activeTab) {
//       case "home":
//         return renderHomeContent();
//       case "about":
//         return (
//           <div className="space-y-8">
//             {/* Highlights Section */}
//             <div className="overflow-hidden cardStyle p-[30px]">
//               {/* <HighlightsSection stats={organizationProfile.highlights} /> */}
//             </div>
//             {/* About Section */}
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <AboutSection
//                 about={mockBusiness.description}
//                 businessType={mockBusiness.type}
//                 industry="Education & Technology"
//                 foundedYear={mockBusiness.foundedYear.toString()}
//                 companySize={`${mockBusiness.employeeCount}+ employees`}
//                 website={mockBusiness.website}
//                 cin="L12345MH2010PLC123456"
//                 gst="27AABCE1234B1Z5"
//                 pan="AABCE1234B"
//                 tan="AABCE12345"
//                 tradeLicense={{
//                   number: "TL123456",
//                   expiry: "2025-12-31",
//                 }}
//                 msme="UDYAM-MH-12-1234567"
//                 iec="1234567890"
//                 specialities={[
//                   "Industry-Leading Research",
//                   "Global Partnerships",
//                   "Innovation Hub",
//                   "Career Development",
//                   "Quality Education",
//                   "Modern Infrastructure",
//                 ]}
//               />
//             </div>
//             {/* Rankings Section */}
//             {/* <div className="overflow-hidden cardStyle p-[30px]">
//               <RankingsSection rankings={rankings} />
//             </div> */}
//             {/* Facilities Section */}
//             {/* <div className="overflow-hidden cardStyle p-[30px]">
//               <FacilitiesSection
//                 facilities={facilities}
//                 infrastructure={infrastructure}
//               />
//             </div> */}
//             {/* Placements Section */}
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <PlacementsSection
//                 stats={mockPlacementStats}
//                 topRecruiters={recruiters}
//               />
//             </div>
//             {/* Awards & Memberships Section */}
//             {/* <div className="overflow-hidden cardStyle p-[30px]">
//               <AwardsSection awards={awardss} memberships={memberships} />
//             </div> */}
//             {/* Quality Section */}
//             {/* <div className="overflow-hidden cardStyle p-[30px]">
//               <QualitySection
//                 qualityPolicy={mockQualityPolicy}
//                 certifications={certification}
//                 complianceStandards={compilation}
//               />
//             </div> */}
//             {/* Trade Markets Section */}
//             {/* <div className="overflow-hidden cardStyle p-[30px]">
//               <TradeMarketsSection tradeMarketInfo={mockTradeMarketInfo} />
//             </div> */}
//             {/* Scholarships Section */}
//             {/* <div className="overflow-hidden cardStyle p-[30px]">
//               <ScholarshipsSection scholarships={scholarships} />
//             </div> */}
//             {/* Locations Section */}
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <LocationsSection addresses={addresss} />
//             </div>
//             {/* Contact Section */}
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <ContactSection contactInfo={mockContactInfo} />
//             </div>
//           </div>
//         );
//       case "courses":
//         return (
//           <div className="space-y-8">
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <CoursesSection courses={courses} />
//             </div>
//           </div>
//         );
//       case "facilities":
//         return (
//           <div className="overflow-hidden cardStyle p-[30px]">
//             <FacilitiesSection
//               facilities={facilities}
//               infrastructure={infrastructure}
//             />
//           </div>
//         );
//       case "faculty":
//         return (
//           <ListingSection
//             title="Our Faculty"
//             items={faculties}
//             filters={[
//               {
//                 label: "Department",
//                 options: ["Computer Science", "Engineering", "Business"],
//               },
//               {
//                 label: "Designation",
//                 options: [
//                   "Professor",
//                   "Associate Professor",
//                   "Assistant Professor",
//                 ],
//               },
//             ]}
//             renderItem={(faculty) => (
//               <div className="p-4">
//                 <div className="flex items-center gap-4">
//                   <div className="w-16 h-16 rounded-full overflow-hidden">
//                     <img
//                       src={faculty.image || "/images/avatars/no-avatar.svg"}
//                       alt={faculty.name}
//                       width={64}
//                       height={64}
//                       className="object-cover"
//                     />
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-blue-500 text-[18px]">
//                       {faculty.name}
//                     </h3>
//                     <p className="text-sm text-gray-600">
//                       {faculty.designation}
//                     </p>
//                     <p className="text-sm text-gray-500">
//                       {faculty.department}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           />
//         );
//       case "products":
//         return (
//           <div className="space-y-8">
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <ProductsSection products={products} />
//             </div>
//           </div>
//         );
//       case "services":
//         return (
//           <div className="space-y-8">
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <ServicesSection services={service} />
//             </div>
//           </div>
//         );
//       case "jobs":
//         return (
//           <div className="space-y-8">
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <JobsSection jobs={job} />
//             </div>
//           </div>
//         );
//       case "events":
//         return (
//           <div className="space-y-8">
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <EventsSection events={event} />
//             </div>
//           </div>
//         );
//       case "contact":
//         return (
//           <div className="overflow-hidden cardStyle p-[30px]">
//             <ContactSection contactInfo={mockContactInfo} />
//           </div>
//         );
//       case "reviews":
//         return (
//           <div className="space-y-8">
//             <div className="overflow-hidden cardStyle p-[30px]">
//               <ReviewsSection
//                 overallRating={4.6}
//                 totalReviews={379}
//                 verifiedReviews={379}
//                 ratingCounts={ratingCounts}
//                 metrics={matrics}
//                 reviews={reviews}
//                 lastUpdated="25 Oct '24"
//               />
//             </div>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };
//   return (
//     <>
//       <UserHeader />
//       <ClientOnly>
//         <div className="min-h-screen bg-gradient-to-br from-gray-10 to-indigo-70 font-inter antialiased pt-20">
//           <div className="w-full mx-auto px-6 py-8 overflow-hidden">
//             <div className="grid grid-cols-1 xl:grid-cols-[1fr,360px] gap-6">
//               <div className="space-y-6">
//                 <div className="cardStyle overflow-hidden">
//                   <BusinessDetailsSection
//                     business={mockBusiness}
//                     activeTab={activeTab}
//                     onTabChange={handleTabChange}
//                   />
//                 </div>
//                 {/* Tab Content */}
//                 <div className="space-y-6">{renderContent()}</div>
//               </div>
//               <div className="space-y-6">
//                 <div className="cardStyle overflow-hidden">
//                   <QuickLinksSection />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </ClientOnly>
//     </>
//   );
// };
// export default BusinessProfilePage;
"use client";
import {
  AboutSection,
  AwardsSection,
  BusinessDetailsSection,
  ContactSection,
  CoursesSection,
  EventsSection,
  FacilitiesSection,
  HighlightsSection,
  JobsSection,
  LocationsSection,
  PlacementsSection,
  ProductsSection,
  QualitySection,
  QuickLinksSection,
  RankingsSection,
  ReviewsSection,
  ScholarshipsSection,
  ServicesSection,
  TradeMarketsSection,
} from "@/components/business/profile";
import ListingSection from "@/components/business/profile/ListingSection";
import type { Product } from "@/components/business/profile/ProductsSection";
import ClientOnly from "@/components/common/ClientOnly";
import MainHeader from "@/components/ui/main-title";
import UserHeader from "@/components/user/UserHeader";
import { mockContactInfo } from "@/config/constant";
import axiosInstance from "@/store/axiosInstance";
import {
  Business,
  Course,
  Event,
  Faculty,
  Job,
  Service,
  TabType,
} from "@/types/business";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
const BusinessProfilePage = () => {
  const searchQuery = useSearchParams();
  const [activeTab, setActiveTab] = useState<any>(
    searchQuery.get("tab") || "about"
  );
  console.log(activeTab);
  const [products, SetProducts] = useState<Product[]>([]);
  const [faculties, SetFaculty] = useState<Faculty[]>([]);
  const [facilities, SetFacilities] = useState<any[]>([]);
  const [reviews, SetReviews] = useState<any[]>([]);
  const [infrastructure, SetInfrastructure] = useState<any[]>([]);
  const [matrics, SetMatrics] = useState<any[]>([]);
  const [service, SetService] = useState<Service[]>([]);
  const [job, SetJob] = useState<Job[]>([]);
  const [event, SetEvent] = useState<Event[]>([]);
  const [organizationProfile, setOrganizationProfile] = useState<any>();
  const param = useParams();
  useEffect(() => {
    const fetchOrganizationProfile = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/organization/getOragnizationProfile/${param.profile}`
        );
        console.log(response.data.data);
        setOrganizationProfile(response.data.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchOrganizationProfile();
  }, [param]);
  const router = useRouter();

  const handleTabChange = (tab: TabType) => {
    router.push(`?tab=${tab}`, undefined);
    setActiveTab(tab);
  };
  // Mock data

  const ratingCounts = {
    5: 320,
    4: 39,
    3: 8,
    2: 2,
    1: 0,
  };

  // const renderHomeContent = () => (
  //   <div className="space-y-8">
  //     {/* Highlights Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <MainHeader klass="cardHeading" title="Highlights"></MainHeader>
  //       {highlights.map((item, index) => (
  //         <div
  //           key={index}
  //           className="flex items-center gap-4 border-[1px] p-[20px] rounded-[10px] cardStyle"
  //         >
  //           <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
  //             {item.icon}
  //           </div>
  //           <div>
  //             <h3 className="font-normal text-blue-600">{item.name}</h3>
  //             <p className="text-sm text-blue-600">{item.grade}</p>
  //           </div>
  //         </div>
  //       ))}
  //     </section>
  //     {/* About Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <MainHeader klass="cardHeading" title="About"></MainHeader>

  //       <div className="prose max-w-none">
  //         <p className="text-gray-600">
  //           Karnavati University is a private institution which was established
  //           in 2017. Karnavati University comprises six constituent colleges
  //           that include the Unitedworld Institute of Design, Unitedworld School
  //           of Business, Unitedworld School of Liberal Arts & Mass
  //           Communication, Unitedworld School of Law, Unitedworld School of
  //           Computational Intelligence, and Karnavati School of Dentistry.
  //         </p>
  //         <p className="text-gray-600">
  //           Karnavati University offers a variety of undergraduate,
  //           postgraduate, and doctoral programmes in several disciplines. The
  //           university is committed to providing quality education and fostering
  //           innovation and research.
  //         </p>
  //       </div>
  //     </section>
  //     {/* Rankings & Facilities Section */}
  //     {/* <section className="cardStyle p-[30px] space-y-4">
  //       <div className="flex justify-between items-center mb-4">
  //         <MainHeader klass="cardHeading" title="Rankings & Facilities"></MainHeader>
  //         <Link href="/business/profile?tab=about" className="text-blue-600 hover:text-blue-700 font-medium">
  //           View More
  //         </Link>
  //       </div>
  //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  //         <div className="space-y-4">
  //           <MainHeader klass='font-normal' title="Rankings"></MainHeader>
  //           <ul className="space-y-2">
  //             {
  //               rank.map((item, index) => (
  //                 <li key={index} className="flex items-center gap-2">
  //                   <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
  //                   <span className="text-gray-600">{item.name}</span>
  //                 </li>
  //               ))
  //             }
  //           </ul>
  //         </div>
  //         <div className="space-y-4">
  //           <MainHeader klass="cardHeading" title="Key Facilities"></MainHeader>
  //           <ul className="space-y-2">
  //             {
  //               key.map((item, index) => (
  //                 <li key={index} className="flex items-center gap-2">
  //                   <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
  //                   <span className="text-gray-600">{item.name}</span>
  //                 </li>
  //               ))
  //             }
  //           </ul>
  //         </div>
  //       </div>
  //     </section> */}
  //     {/* Popular Courses Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <div className="flex justify-between items-center mb-4">
  //         <h2 className="text-xl font-medium text-blue-500 flex items-center">
  //           Popular Courses
  //         </h2>
  //         <Link
  //           href="/business/profile?tab=courses"
  //           className="text-blue-600 hover:text-blue-700 font-medium"
  //         >
  //           View All
  //         </Link>
  //       </div>
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
  //         {courses.map((course) => (
  //           <div
  //             key={course.id}
  //             className="bg-gray-50 rounded-xl p-4 space-y-3 cardStyle"
  //           >
  //             <h3 className="font-normal text-[18px] leading-tight text-blue-500">
  //               {course.name}
  //             </h3>
  //             <p className="text-[16px] text-gray-600 mt-1">
  //               {course.duration}
  //             </p>
  //             <div className="mt-2 flex items-center gap-2">
  //               <FaStar className="w-4 h-4 text-yellow-400" />
  //               <span className="text-[16px] text-gray-600">
  //                 {course.rating}
  //               </span>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </section>
  //     {/* Featured Products Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <div className="flex justify-between items-center mb-4">
  //         <MainHeader
  //           klass="cardHeading"
  //           title="Featured Products"
  //         ></MainHeader>
  //         <Link
  //           href="/business/profile?tab=products"
  //           className="text-blue-600 hover:text-blue-700 font-medium"
  //         >
  //           View All
  //         </Link>
  //       </div>
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  //         {products.map((product) => (
  //           <div
  //             key={product.id}
  //             className="bg-gray-50 rounded-xl p-4 cardStyle"
  //           >
  //             <h3 className="font-normal text-[18px] leading-tight text-blue-500">
  //               {product.name}
  //             </h3>
  //             <p className="text-sm text-gray-600 mt-1">
  //               {product.description}
  //             </p>
  //             <div className="mt-2 text-blue-600 font-medium">
  //               ₹{product.price.current}
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </section>
  //     {/* Our Services Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <div className="flex justify-between items-center mb-4">
  //         <MainHeader klass="cardHeading" title="Our Services"></MainHeader>
  //         <Link
  //           href="/business/profile?tab=services"
  //           className="text-blue-600 hover:text-blue-700 font-medium"
  //         >
  //           View All
  //         </Link>
  //       </div>
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  //         {service.slice(0, 3).map((service) => (
  //           <div
  //             key={service.id}
  //             className="bg-gray-50 rounded-xl p-4 cardStyle"
  //           >
  //             <h3 className="font-normal text-[18px] leading-tight text-blue-500">
  //               {service.name}
  //             </h3>
  //             <p className="text-sm text-gray-600 mt-1">
  //               {service.description}
  //             </p>
  //             <div className="mt-2 text-blue-600 font-medium">
  //               ₹{service.price.amount}
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </section>
  //     {/* Latest Jobs Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <div className="flex justify-between items-center mb-4">
  //         <MainHeader klass="cardHeading" title="Latest Jobs"></MainHeader>
  //         <Link
  //           href="/business/profile?tab=jobs"
  //           className="text-blue-600 hover:text-blue-700 font-medium"
  //         >
  //           View All
  //         </Link>
  //       </div>
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  //         {job.map((job) => (
  //           <div key={job.id} className="bg-gray-50 rounded-xl p-4 cardStyle">
  //             <h3 className="font-normal text-[18px] leading-tight text-blue-500">
  //               {job.title}
  //             </h3>
  //             <p className="text-sm text-gray-600 mt-1">{job.department}</p>
  //             <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
  //               <span>{job.location}</span>
  //               <span>•</span>
  //               <span>{job.type}</span>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </section>
  //     {/* Upcoming Events Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <div className="flex justify-between items-center mb-4">
  //         <MainHeader klass="cardHeading" title="Upcoming Events"></MainHeader>
  //         <Link
  //           href="/business/profile?tab=events"
  //           className="text-blue-600 hover:text-blue-700 font-medium"
  //         >
  //           View All
  //         </Link>
  //       </div>
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  //         {event.slice(0, 3).map((event) => (
  //           <div
  //             key={event.id}
  //             className="bg-gray-50 rounded-xl p-4 cardStyle space-y-[10px]"
  //           >
  //             <h3 className="font-normal text-[18px] leading-tight text-blue-500">
  //               {event.name}
  //             </h3>
  //             <p className="text-sm text-gray-600 mt-1">{event.date}</p>
  //             <div className="text-[14px] text-gray-600">
  //               <span>{event.time}, </span>
  //               <span>{event.venue}</span>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </section>
  //     {/* Our Faculty Section */}
  //     <section className="cardStyle p-[30px] space-y-4">
  //       <div className="flex justify-between items-center mb-4">
  //         <MainHeader klass="cardHeading" title="Our Faculty"></MainHeader>
  //         <Link
  //           href="/business/profile?tab=faculty"
  //           className="text-blue-600 hover:text-blue-700 font-medium"
  //         >
  //           View All
  //         </Link>
  //       </div>
  //       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
  //         {faculties.slice(0, 4).map((faculty) => (
  //           <div
  //             key={faculty.id}
  //             className="bg-gray-50 rounded-xl p-4 text-center cardStyle"
  //           >
  //             <div className="relative w-[80px] mx-auto mb-3">
  //               <img
  //                 src={
  //                   faculty.image
  //                     ? faculty.image
  //                     : "/images/avatars/no-avatar.svg"
  //                 }
  //                 className="rounded-full object-cover"
  //                 alt=""
  //               />
  //             </div>
  //             <h3 className="font-normal text-[18px] leading-tight text-blue-500 mb-[1px]">
  //               {faculty.name}
  //             </h3>
  //             <p className="text-sm text-gray-600 mb-[15px]">
  //               {faculty.designation}
  //             </p>
  //             <p className="text-sm text-gray-600">{faculty.department}</p>
  //           </div>
  //         ))}
  //       </div>
  //     </section>
  //   </div>
  // );
  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <></>;
      // return renderHomeContent();
      case "about":
        return (
          <div className="space-y-8">
            {/* Highlights Section */}
            {organizationProfile?.highLight?.length > 0 ? (
              <div className="overflow-hidden cardStyle p-[30px]">
                <HighlightsSection stats={organizationProfile.highLight} />
              </div>
            ) : (
              <></>
            )}
            {/* About Section */}
            <div className="overflow-hidden cardStyle p-[30px]">
              <AboutSection
                about={organizationProfile?.overview}
                businessType={organizationProfile?.type}
                industry="Education & Technology"
                foundedYear={organizationProfile?.foundedYear?.toString()}
                companySize={`${organizationProfile?.employeeCount}+ employees`}
                website={organizationProfile?.website}
                cin={organizationProfile?.statutory?.CIN}
                gst={organizationProfile?.statutory?.GST}
                pan={organizationProfile?.statutory?.PAN}
                tan={organizationProfile?.statutory?.TAN}
                tradeLicense={organizationProfile?.tradeLicenseNumber?.TAN}
                msme={organizationProfile?.statutory?.MSMERegistrationNumber}
                iec={organizationProfile?.statutory?.importExportCode}
                specialities={organizationProfile?.specialities}
              />
            </div>
            {/* Rankings Section */}
            {/* <div className="overflow-hidden cardStyle p-[30px]">
              <RankingsSection rankings={rankings} />
            </div> */}
            {/* Facilities Section */}
            {/* <div className="overflow-hidden cardStyle p-[30px]">
              <FacilitiesSection
                facilities={facilities}
                infrastructure={infrastructure}
              />
            </div> */}
            {/* Placements Section */}
            {organizationProfile?.placementOverView ? (
              <div className="overflow-hidden cardStyle p-[30px]">
                <PlacementsSection
                  placementOverView={organizationProfile.placementOverView}
                />
              </div>
            ) : (
              <></>
            )}

            {/* Awards & Memberships Section */}
            {/* <div className="overflow-hidden cardStyle p-[30px]">
              <AwardsSection awards={awardss} memberships={memberships} />
            </div> */}
            {/* Quality Section */}
            {/* <div className="overflow-hidden cardStyle p-[30px]">
              <QualitySection
                qualityPolicy={mockQualityPolicy}
                certifications={certification}
                complianceStandards={compilation}
              />
            </div> */}
            {/* Trade Markets Section */}
            {/* <div className="overflow-hidden cardStyle p-[30px]">
              <TradeMarketsSection tradeMarketInfo={mockTradeMarketInfo} />
            </div> */}
            {/* Scholarships Section */}
            {/* <div className="overflow-hidden cardStyle p-[30px]">
              <ScholarshipsSection scholarships={scholarships} />
            </div> */}
            {/* Locations Section */}
            <div className="overflow-hidden cardStyle p-[30px]">
              <LocationsSection addresses={organizationProfile?.locations} />
            </div>
            {/* Contact Section */}
            <div className="overflow-hidden cardStyle p-[30px]">
              <ContactSection contactInfo={mockContactInfo} />
            </div>
          </div>
        );
      case "courses":
        return (
          <div className="space-y-8">
            <div className="overflow-hidden cardStyle p-[30px]">
              <CoursesSection organization={organizationProfile} />
            </div>
          </div>
        );
      case "facilities":
        return (
          <div className="overflow-hidden cardStyle p-[30px]">
            <FacilitiesSection
              facilities={facilities}
              infrastructure={infrastructure}
            />
          </div>
        );
      case "faculty":
        return (
          <ListingSection
            title="Our Faculty"
            items={faculties}
            filters={[
              {
                label: "Department",
                options: ["Computer Science", "Engineering", "Business"],
              },
              {
                label: "Designation",
                options: [
                  "Professor",
                  "Associate Professor",
                  "Assistant Professor",
                ],
              },
            ]}
            renderItem={(faculty) => (
              <div className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    <img
                      src={faculty.image || "/images/avatars/no-avatar.svg"}
                      alt={faculty.name}
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium text-blue-500 text-[18px]">
                      {faculty.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {faculty.designation}
                    </p>
                    <p className="text-sm text-gray-500">
                      {faculty.department}
                    </p>
                  </div>
                </div>
              </div>
            )}
          />
        );
      case "products":
        return (
          <div className="space-y-8">
            <div className="overflow-hidden cardStyle p-[30px]">
              <ProductsSection products={products} />
            </div>
          </div>
        );
      case "services":
        return (
          <div className="space-y-8">
            <div className="overflow-hidden cardStyle p-[30px]">
              <ServicesSection services={service} />
            </div>
          </div>
        );
      case "jobs":
        return (
          <div className="space-y-8">
            <div className="overflow-hidden cardStyle p-[30px]">
              <JobsSection jobs={job} />
            </div>
          </div>
        );
      case "events":
        return (
          <div className="space-y-8">
            <div className="overflow-hidden cardStyle p-[30px]">
              <EventsSection events={event} />
            </div>
          </div>
        );
      case "contact":
        return (
          <div className="overflow-hidden cardStyle p-[30px]">
            <ContactSection contactInfo={mockContactInfo} />
          </div>
        );
      case "reviews":
        return (
          <div className="space-y-8">
            <div className="overflow-hidden cardStyle p-[30px]">
              <ReviewsSection
                overallRating={4.6}
                totalReviews={379}
                verifiedReviews={379}
                ratingCounts={ratingCounts}
                metrics={matrics}
                reviews={reviews}
                lastUpdated="25 Oct '24"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };
  return (
    <>
      <UserHeader />
      <ClientOnly>
        <div className="min-h-screen bg-gradient-to-br from-gray-10 to-indigo-70 font-inter antialiased pt-20">
          <div className="w-full mx-auto px-6 py-8 overflow-hidden">
            <div className="grid grid-cols-1 xl:grid-cols-[1fr,360px] gap-6">
              <div className="space-y-6">
                <div className="cardStyle overflow-hidden">
                  {organizationProfile ? (
                    <BusinessDetailsSection
                      organization={organizationProfile}
                      activeTab={activeTab}
                      onTabChange={handleTabChange}
                    />
                  ) : (
                    <></>
                  )}
                </div>
                {/* Tab Content */}
                <div className="space-y-6">{renderContent()}</div>
              </div>
              <div className="space-y-6">
                <div className="cardStyle overflow-hidden">
                  <QuickLinksSection />
                </div>
              </div>
            </div>
          </div>
        </div>
      </ClientOnly>
    </>
  );
};
export default BusinessProfilePage;
