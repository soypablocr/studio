
"use server";

export async function getImageDataUri(url: string): Promise<string> {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch image. Status: ${response.status} ${response.statusText}`);
        }
        const blob = await response.blob();
        if (!blob.type.startsWith('image/')) {
            throw new Error(`Fetched content is not an image. MIME type: ${blob.type}`);
        }
        const buffer = Buffer.from(await blob.arrayBuffer());
        const dataUri = `data:${blob.type};base64,${buffer.toString('base64')}`;
        return dataUri;
    } catch (error: any) {
        console.error("Error fetching image data URI:", error.message);
        // Rethrow with a more specific message if possible, otherwise a generic one
        throw new Error(error.message || "Could not get image from URL.");
    }
}
