import {
  ShareServiceClient,
  ShareDirectoryClient,
  ShareFileClient
} from "@azure/storage-file-share";

export default class AzureBlobHelper {
  public static readonly connectStr =
    "DefaultEndpointsProtocol=https;" +
    "AccountName=eemipefilesstorage;" +
    "AccountKey=J5vplEj3qqyLDdX0th4KZC0+ZDEjIo1+uTENA1CzJMmT4ZqgvF1gItIRYO8w30PR2K7tCBXiBx/v/PeI4I590A==;"+
    "EndpointSuffix=core.windows.net;";

  public static async createFileShare(connectStr: string, shareName: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      await shareClient.create();
      return true;
    } catch (e: any) {
      console.log("createFileShare exception:", e.message);
      return false;
    }
  }

  public static async deleteFileShare(connectStr: string, shareName: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      await shareClient.delete();
      return true;
    } catch (e: any) {
      console.log("deleteFileShare exception:", e.message);
      return false;
    }
  }

  public static async createDirectory(connectStr: string, shareName: string, dirName: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      const directoryClient = shareClient.getDirectoryClient(dirName);
      await directoryClient.create();
      return true;
    } catch (e: any) {
      console.log("createDirectory exception:", e.message);
      return false;
    }
  }

  public static async deleteDirectory(connectStr: string, shareName: string, dirName: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      const directoryClient = shareClient.getDirectoryClient(dirName);
      await directoryClient.delete();
      return true;
    } catch (e: any) {
      console.log("deleteDirectory exception:", e.message);
      return false;
    }
  }

  public static async enumerateFilesAndDirs(connectStr: string, shareName: string, dirName: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      const directoryClient = shareClient.getDirectoryClient(dirName);

      for await (const item of directoryClient.listFilesAndDirectories()) {
        console.log(`Resource: ${item.name}\t Directory? ${item.kind === 'directory'}`);
      }

      return true;
    } catch (e: any) {
      console.log("enumerateFilesAndDirs exception:", e.message);
      return false;
    }
  }

  public static async uploadFile(connectStr: string, shareName: string, dirName: string, filePath: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      const directoryClient = shareClient.getDirectoryClient(dirName);
      const fileName = filePath.split('/').pop() || filePath;
      const fileClient = directoryClient.getFileClient(fileName);
      const fs = await import('fs');
      const stats = fs.statSync(filePath);
      await fileClient.create(stats.size);
      await fileClient.uploadFile(filePath);
      return true;
    } catch (e: any) {
      console.log("uploadFile exception:", e.message);
      return false;
    }
  }

  public static async downloadFile(connectStr: string, shareName: string, dirName: string, destDir: string, fileName: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      const directoryClient = shareClient.getDirectoryClient(dirName);
      const fileClient = directoryClient.getFileClient(fileName);
      await fileClient.downloadToFile(`${destDir}/${fileName}`);
      return true;
    } catch (e: any) {
      console.log("downloadFile exception:", e.message);
      return false;
    }
  }

  public static async deleteFile(connectStr: string, shareName: string, dirName: string, fileName: string): Promise<boolean> {
    try {
      const serviceClient = ShareServiceClient.fromConnectionString(connectStr);
      const shareClient = serviceClient.getShareClient(shareName);
      const directoryClient = shareClient.getDirectoryClient(dirName);
      const fileClient = directoryClient.getFileClient(fileName);
      await fileClient.delete();
      return true;
    } catch (e: any) {
      console.log("deleteFile exception:", e.message);
      return false;
    }
  }
}
