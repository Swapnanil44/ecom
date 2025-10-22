import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

// TODO: Replace with your actual auth logic
// For example, using NextAuth.js:
// import { auth } from "@/auth"; 
//
// async function getUser() {
//   const session = await auth();
//   if (!session?.user?.id) return null;
//   return { id: session.user.id };
// }
//
// Using a placeholder for this example:
async function getAuthenticatedUser() {
  // Simulate getting a user session.
  // In a real app, this would check a cookie or token.
  const userId = "user_placeholder_id_from_session"; // Replace this
  
  if (!userId) return null;
  return { id: userId };
}


const f = createUploadthing();

// This is your file router
export const ourFileRouter = {
  // Define an "endpoint" (the name you'll use on the client)
  imageUploader: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    // 1. Set permissions/middleware
    .middleware(async ({ req }) => {
      // This code runs on your server BEFORE upload
      const user = await getAuthenticatedUser();

      // If you throw, the user will not be able to upload
      if (!user) {
        throw new UploadThingError("Unauthorized: You must be logged in to upload images.");
      }

      // Whatever is returned here is accessible in onUploadComplete
      return { userId: user.id };
    })
    // 2. Define what to do after upload (runs on server)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Upload complete for userId:", metadata.userId);
      console.log("file url", file.url);

      // Whatever is returned here is sent to the client's `onClientUploadComplete`
      return { uploadedBy: metadata.userId, url: file.url };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;