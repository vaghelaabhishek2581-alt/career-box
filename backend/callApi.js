// const fs = require("fs");
// const csv = require("csv-parser");
// const axios = require("axios");

// const baseUrl = "http://localhost:3000"; // Replace this with actual base URL

// const results = [];

// fs.createReadStream("newcourses.csv")
//   .pipe(csv())
//   .on("data", (data) => {
//     results.push(data);
//   })
//   .on("end", async () => {
//     for (const course of results) {
//       try {
//         console.log(course);
//         const payload = {
//           name: course.name,
//           description: course.description,
//           program: course.program,
//           level: course.level,
//         };
//         const response = await axios.post(
//           `${baseUrl}/admin/v1/course/`,
//           payload,
//           {
//             headers: {
//               "Content-Type": "application/json",
//               Authorization:
//                 "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTBkMWEzY2RhNDUyYjFiYjAyMDQ2NyIsInJvbGUiOiJhZG1pbiIsImVtYWlsIjoidmFnaGVsYWFiaGlzaGVrMjU4MCsxQGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOnRydWUsImlhdCI6MTc0ODg2OTcyNywiZXhwIjoxNzQ4OTU2MTI3fQ.p4cn9hwB4pB26iBWhP8p2uDXI8ad5oiVk9-HMqIy9CM",
//             },
//           }
//         );

//         console.log(`Success: ${course.name}`, response.data.data.message);
//       } catch (error) {
//         console.error(
//           `Error for ${course.name}:`,
//           error.response?.data || error.message
//         );
//       }
//     }
//   });
// const fs = require("fs");
// const csv = require("csv-parser");
// const axios = require("axios");

// const baseUrl = "http://localhost:3000"; // Replace with actual base URL
// const results = [];
// const seenCourses = new Map(); // key: unique signature, value: line number
// const duplicates = [];

// let lineNumber = 1;

// fs.createReadStream("universitycollage.csv")
//   .pipe(csv())
//   .on("data", (data) => {
//     lineNumber++;
//     const key = `${data.name.trim()}|${data.description.trim()}|${data.program.trim()}|${data.level.trim()}`;
//     if (seenCourses.has(key)) {
//       duplicates.push({ ...data, line: lineNumber });
//     } else {
//       seenCourses.set(key, lineNumber);
//       results.push(data);
//     }
//   })
//   .on("end", async () => {
//     console.log(`Found ${duplicates.length} duplicate course(s):`);
//     duplicates.forEach((d) => {
//       console.log(`Duplicate at line ${d.line}:`, d);
//     });

//     for (const course of results) {
//       try {
//         const payload = {
//           name: course.name,
//           description: course.description,
//           program: course.program,
//           level: course.level,
//         };
//         const response = await axios.post(
//           `${baseUrl}/admin/v1/course/`,
//           payload,
//           {
//             headers: {
//               "Content-Type": "application/json",
// Authorization:
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4NDQ0NzUwZmI4N2M4N2U4MmQyZjgwMCIsInJvbGUiOiJhZG1pbiIsImVtYWlsIjoibWFoZXNocGF0ZWwzMTEyQGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOnRydWUsImlhdCI6MTc0OTMwNjcxOSwiZXhwIjoxNzQ5MzkzMTE5fQ.rAE-m2IhzBD55JLOpNw9TO0qeqvo65J3XaGWiOeYMvY",
//             },
//           }
//         );
//         console.log(`Success: ${course.name}`, response.data.data.message);
//       } catch (error) {
//         console.error(
//           `Error for ${course.name}:`,
//           error.response?.data || error.message
//         );
//       }
//     }
//   });
const fs = require("fs");
const csv = require("csv-parser");
const axios = require("axios");

const baseUrl = "https://api.careerbox.in"; // Update as needed
const results = [];

fs.createReadStream("universitycollage.csv")
  .pipe(csv())
  .on("data", (data) => {
    results.push(data);
  })
  .on("end", async () => {
    for (const item of results) {
      try {
        // Clean up the item to trim whitespace and ignore empty keys
        const cleanedItem = Object.fromEntries(
          Object.entries(item)
            .filter(([key, _]) => key.trim() !== "")
            .map(([key, value]) => [key.trim(), value.trim()])
        );

        // Create payload
        const payload = {
          email: cleanedItem["email"],
          instituteName: cleanedItem["instituteName"],
          organizationType: cleanedItem["organizationType"],
          universityType: cleanedItem["universityType"],
          establishmentYear: /^\d{4}$/.test(cleanedItem["Establishment"])
            ? parseInt(cleanedItem["Establishment"])
            : null,
          contactName: "Default Contact",
          contactNo: cleanedItem["Contact No."],
          address: cleanedItem["Address"],
          country: cleanedItem["Country"],
          state: cleanedItem["State"],
          city: cleanedItem["City"],
          zipCode: cleanedItem["zipCode"],
          contactViaMobile: false,
          contactViaEmail: true,
          subscribeToNewsletter: false,
          isAgreed: true,
        };
        console.log(payload);
        // console.log("payload", payload);
        const response = await axios.post(
          `${baseUrl}/inquiry/institute`,
          payload,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4NDQ0NzUwZmI4N2M4N2U4MmQyZjgwMCIsInJvbGUiOiJhZG1pbiIsImVtYWlsIjoibWFoZXNocGF0ZWwzMTEyQGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOnRydWUsImlhdCI6MTc0OTMwNjcxOSwiZXhwIjoxNzQ5MzkzMTE5fQ.rAE-m2IhzBD55JLOpNw9TO0qeqvo65J3XaGWiOeYMvY",
            },
          }
        );

        console.log(`Success: ${item["instituteName"]}`, response.data);
      } catch (error) {
        console.error(
          `Error for ${item["instituteName"]}:`,
          error.response?.data || error.message
        );
      }
    }
  });
