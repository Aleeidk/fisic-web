export class DriveVideoService {
  constructor(env = import.meta.env) {
    this.apiKey = env?.VITE_GOOGLE_DRIVE_API_KEY || "";
  }

  isConfigured() {
    return typeof this.apiKey === "string" && this.apiKey.trim() !== "";
  }

  getVideoUrl(fileId) {
    if (!this.isConfigured() || !fileId) {
      return null;
    }

    return `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${this.apiKey}`;
  }
}

export const driveVideoService = new DriveVideoService();

export default DriveVideoService;
