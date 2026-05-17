import fs from "fs";
import path from "path";

export interface PortfolioAsset {
  src: string;
  type: "video" | "image";
}

export interface PortfolioData {
  ugcVideos: PortfolioAsset[];
  cinematicVideos: PortfolioAsset[];
  cinematicPhotos: PortfolioAsset[];
}

export function getPortfolioData(): PortfolioData {
  const publicDir = path.join(process.cwd(), "public");

  const ugcDir = path.join(publicDir, "portfolio", "ugc-videos");
  const cinematicVideosDir = path.join(publicDir, "portfolio", "cinematic-videos");
  const cinematicPhotosDir = path.join(publicDir, "portfolio", "cinematic-photos");

  const getFiles = (dir: string, baseRoute: string): PortfolioAsset[] => {
    if (!fs.existsSync(dir)) return [];
    
    const files: PortfolioAsset[] = [];
    const walk = (currentDir: string, currentRoute: string) => {
      const items = fs.readdirSync(currentDir);
      for (const item of items) {
        const fullPath = path.join(currentDir, item);
        const route = path.join(currentRoute, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          walk(fullPath, route);
        } else {
          const ext = path.extname(item).toLowerCase();
          if ([".mp4", ".mov", ".webm"].includes(ext)) {
            files.push({ src: route.replace(/\\/g, "/"), type: "video" });
          } else if ([".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext)) {
            files.push({ src: route.replace(/\\/g, "/"), type: "image" });
          }
        }
      }
    };

    walk(dir, baseRoute);
    return files;
  };

  return {
    ugcVideos: getFiles(ugcDir, "/portfolio/ugc-videos"),
    cinematicVideos: getFiles(cinematicVideosDir, "/portfolio/cinematic-videos"),
    cinematicPhotos: getFiles(cinematicPhotosDir, "/portfolio/cinematic-photos"),
  };
}
