module.exports = {
  production: false,
  mongoURI:
    "mongodb+srv://jon:vatsal00@cluster0.esqiu8v.mongodb.net/career-box?retryWrites=true&w=majority",
  jwtSecret: "heyitsvatsalhere",
  PORT: "5002",
  IMAGEPATH: "/uploads",
  FILESIZE: "50MB",
  FILETYPES: "/csv|json|jpeg|jpg|png|webp/",
  server: {
    port: "4000",
    adminPort: "4001",
  },
  jwt: {
    tokenSecret: "developmentjwtsecret",
    tokenExpireTime: "100h",
    refreshTokenSecret: "developmentrefreshjwtsecret",
    refreshTokenExpireTime: "180 days",
    refreshTokenHashSecret: "refreshTokenHash",
    saltRounds: "2",
  },
  redis: {
    host: "localhost",
    port: 6379,
    password: "password",
  },
  emailSetup: {
    region: process.env.AWS_REGION, // Replace with the AWS region for your SES
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    from: "business@careerbox.in",
  },
  s3: {
    userImages: "",
  },
  sowPath: {
    path: "http://192.168.1.75:5002/server/uploads/sows",
  },
  image: {
    fileSize: "10MB",
  },
};
