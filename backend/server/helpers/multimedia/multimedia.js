const path = require("path");
const aws = require("aws-sdk");

const s3Client = new aws.S3({
  accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

const PROFILE_BUCKET_NAME = process.env.AWS_S3_PROFILE_BUCKET;
const ORGANIZATION_BUCKET_NAME = process.env.AWS_S3_ORGANIZATION_BUCKET;
const DOCUMENT_BUCKET_NAME = process.env.AWS_S3_DOCUMENT_BUCKET;

const uploadImage = async (file, userId, imageType) => {
  if (!file || !userId || !imageType) {
    throw new Error("File, userId, and imageType are required");
  }

  const extension = path.extname(file.originalname);
  const key = `users/${userId}/profile/${imageType}${extension}`;

  const listParams = {
    Bucket: PROFILE_BUCKET_NAME,
    Prefix: `users/${userId}/profile/${imageType}`,
  };

  try {
    const existingFiles = await s3Client.listObjectsV2(listParams).promise();

    if (existingFiles?.Contents.length > 0) {
      const deleteParams = {
        Bucket: PROFILE_BUCKET_NAME,
        Delete: {
          Objects: existingFiles?.Contents.map((file) => ({ Key: file.Key })),
        },
      };
      await s3Client.deleteObjects(deleteParams).promise();
    }

    const uploadParams = {
      Bucket: PROFILE_BUCKET_NAME,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      // ACL: "public-read",
    };

    await s3Client.upload(uploadParams).promise();

    const imageUrl = `https://${PROFILE_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    return imageUrl;
  } catch (error) {
    console.error("Error uploading file:", error);
    throw new Error("Could not upload file. Please try again later.");
  }
};

const uploadOrganizationImage = async (
  file,
  userId,
  organizationId,
  imageType
) => {
  if (!file || !userId || !imageType) {
    throw new Error("File, userId, and imageType are required");
  }

  const extension = path.extname(file.originalname);
  const key = `users/${userId}/organization/${organizationId}/${imageType}${extension}`;

  const listParams = {
    Bucket: ORGANIZATION_BUCKET_NAME,
    Prefix: `users/${userId}/organization/${organizationId}/${imageType}`,
  };

  try {
    const existingFiles = await s3Client.listObjectsV2(listParams).promise();

    if (existingFiles?.Contents.length > 0) {
      const deleteParams = {
        Bucket: ORGANIZATION_BUCKET_NAME,
        Delete: {
          Objects: existingFiles?.Contents.map((file) => ({ Key: file.Key })),
        },
      };
      await s3Client.deleteObjects(deleteParams).promise();
    }

    const uploadParams = {
      Bucket: ORGANIZATION_BUCKET_NAME,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      // ACL: "public-read",
    };

    await s3Client.upload(uploadParams).promise();

    const imageUrl = `https://${ORGANIZATION_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    return imageUrl;
  } catch (error) {
    console.error("Error uploading file:", error);
    throw new Error("Could not upload file. Please try again later.");
  }
};

const uploadOrganizationDocument = async (
  file,
  userId,
  organizationId,
  documentType
) => {
  if (!file || !userId || !documentType) {
    throw new Error("File, userId, and documentType are required");
  }

  const extension = path.extname(file.originalname);
  const key = `users/${userId}/organization/${organizationId}/${documentType}${extension}`;

  const listParams = {
    Bucket: DOCUMENT_BUCKET_NAME,
    Prefix: `users/${userId}/organization/${organizationId}/${documentType}`,
  };

  try {
    const existingFiles = await s3Client.listObjectsV2(listParams).promise();

    if (existingFiles?.Contents.length > 0) {
      const deleteParams = {
        Bucket: DOCUMENT_BUCKET_NAME,
        Delete: {
          Objects: existingFiles?.Contents.map((file) => ({ Key: file.Key })),
        },
      };
      await s3Client.deleteObjects(deleteParams).promise();
    }

    const uploadParams = {
      Bucket: DOCUMENT_BUCKET_NAME,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      // ACL: "public-read",
    };

    await s3Client.upload(uploadParams).promise();

    const imageUrl = `https://${DOCUMENT_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    return imageUrl;
  } catch (error) {
    console.error("Error uploading file:", error);
    throw new Error("Could not upload file. Please try again later.");
  }
};

const deleteDocumentFromS3 = async (userId, organizationId, documentType) => {
  const listParams = {
    Bucket: DOCUMENT_BUCKET_NAME,
    Prefix: `users/${userId}/organization/${organizationId}/${documentType}`,
  };

  try {
    const existingFiles = await s3Client.listObjectsV2(listParams).promise();

    if (existingFiles?.Contents.length > 0) {
      const deleteParams = {
        Bucket: DOCUMENT_BUCKET_NAME,
        Delete: {
          Objects: existingFiles?.Contents.map((file) => ({ Key: file.Key })),
        },
      };
      await s3Client.deleteObjects(deleteParams).promise();
    }
  } catch (error) {
    console.error("Error deleting document:", error);
    throw new Error("Could not delete document. Please try again later.");
  }
};

const uploadProfileImageInS3 = (file, userId) =>
  uploadImage(file, userId, "profileImage");
const uploadCoverImageInS3 = (file, userId) =>
  uploadImage(file, userId, "coverImage");
const uploadOrganizationProfileImageInS3 = (file, userId, organizationId) =>
  uploadOrganizationImage(file, userId, organizationId, "profileImage");
const uploadOrganizationCoverImageInS3 = (file, userId, organizationId) =>
  uploadOrganizationImage(file, userId, organizationId, "coverImage");
const uploadOrganizationDocumentInS3 = (
  file,
  userId,
  organizationId,
  documentType
) => uploadOrganizationDocument(file, userId, organizationId, documentType);

module.exports = {
  uploadProfileImageInS3,
  uploadCoverImageInS3,
  uploadOrganizationProfileImageInS3,
  uploadOrganizationCoverImageInS3,
  uploadOrganizationDocumentInS3,
  deleteDocumentFromS3,
};
