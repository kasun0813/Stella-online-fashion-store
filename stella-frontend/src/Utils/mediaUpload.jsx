

import { createClient } from "@supabase/supabase-js";

const anonkey =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVsZnBxbGd3ZHRpaHZndHh3b2FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NDUzMTAsImV4cCI6MjExMjEyMTMxMH0.S2R6HI-tDLgvLpDMBGxitX8mGNnVmtQQ3uJ6-3N8wBY";
const supabaseUrl = "https://ulfpqlgwdtihvgtxwoaj.supabase.co";

const supabase = createClient(supabaseUrl, anonkey);

export default function mediaUpload(file) {
    return new Promise((resolve, reject) => {
        if (file == null) {
            reject("No file selected");
        } else {
            const timeStamp = new Date().getTime();
            const fileName = timeStamp + "_" + file.name;

            supabase.storage
                .from("images")
                .upload(fileName, file, {
                    upsert: false,
                    cacheControl: "3600",
                })
                .then(({ data, error }) => {
                    if (error) {
                        console.error("Supabase upload error:", error);
                        reject(error);
                        return;
                    }
                    const publicUrl = supabase.storage
                        .from("images")
                        .getPublicUrl(fileName).data.publicUrl;
                    console.log("Uploaded URL:", publicUrl);
                    resolve(publicUrl);
                })
                .catch((err) => {
                    console.error("Supabase catch error:", err);
                    reject(err);
                });
        }
    });
}