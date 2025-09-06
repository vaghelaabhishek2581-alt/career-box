const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');

const fileToJson = (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
  
    const filePath = req.file.path;
    const fileExt = path.extname(req.file.originalname).toLowerCase();
  
    if (fileExt === '.csv') {
      const results = [];
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
          req.jsonData = results; // 👈 storing JSON here
          fs.unlinkSync(filePath); // remove the uploaded file
          next();
        })
        .on('error', (err) => {
          console.error(err);
          res.status(500).json({ error: 'Error parsing CSV file' });
        });
    } else {
      res.status(400).json({ error: 'Unsupported file type' });
    }
  };
  
  module.exports = {
    fileToJson
  };
  