/**
 * Converts a Google Drive share link into a high-res image thumbnail URL for <img> tags.
 * Example input: https://drive.google.com/file/d/1T7xDWtFXLRuSd9vBedOJ2Yvd-atSLZtN/view?usp=sharing
 * Returns: https://drive.google.com/thumbnail?id=1T7xDWtFXLRuSd9vBedOJ2Yvd-atSLZtN&sz=w1200
 */
export function getDriveImageUrl(driveUrl: string): string {
  if (!driveUrl) return '';
  
  // Extract file ID using regex matching /d/ID/ or id=ID
  const match = driveUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || driveUrl.match(/id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    const fileId = match[1];
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
  }
  
  return driveUrl;
}

/**
 * Extracts Google Drive File ID from a view URL.
 */
export function getDriveFileId(driveUrl: string): string | null {
  const match = driveUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || driveUrl.match(/id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}
