import * as fs from 'fs';
import * as path from 'path';

export default class Store {
    
  private static storeInstance: Record<string, any> = {};
  private static readonly basePath: string = path.join(__dirname, 'file');
  private static readonly storeFilePath: string = path.join(Store.basePath, 'storeFile.json');

  public static setupStore(): void {
    if (fs.existsSync(this.storeFilePath) && fs.lstatSync(this.storeFilePath).isFile()) {
      this.storeInstance = this.getJsonObject(this.storeFilePath);
    } else {
      this.storeInstance = {};
      this.createJson(this.storeInstance);
    }
  }

  private static createJson(object: Record<string, any>): void {
    try {
      fs.mkdirSync(this.basePath, { recursive: true });
      fs.writeFileSync(this.storeFilePath, JSON.stringify(object, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error writing JSON file:', e);
    }
  }

  /**
   * Get a value from the virtual instance of the store
   */
  public static getValue(key: string): string | undefined {
    return this.storeInstance[key];
  }

  /**
   * Add a value to the virtual instance of the store
   */
  public static setValue(key: string, value: string): void {
    this.storeInstance[key] = value;
  }

  /**
   * Write a value permanently in the JSON file (not recommended frequently)
   */
  public static writePermanentValue(key: string, value: string): void {
    const jsonObject = this.getJsonObject(this.storeFilePath);

    // Add to both virtual and file-bound objects
    this.storeInstance[key] = value;
    jsonObject[key] = value;

    this.createJson(jsonObject);
  }

  private static getJsonObject(filePath: string): Record<string, any> {
    try {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error reading or parsing JSON file:', e);
      return {};
    }
  }
}
