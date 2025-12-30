import { promises as fs } from 'fs';
import * as path from 'path';

export default class JsonReader<T> {
  
  async parseJsonToObject(jsonName: string): Promise<T> {
    const filePath = path.join(process.cwd(), 'src', 'tests', 'data', 'azure', `${jsonName}.json`);
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T;
  }

  static async jsonToObject<T>(jsonName: string): Promise<T[]> {
    const filePath = path.join(process.cwd(), 'src', 'tests', 'data', 'azure', `${jsonName}.json`);
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T[];
  }

  static async parseJsonToObjectFromAzure<T>(
    jsonName: string,
    isVersionControlFile: boolean
  ): Promise<T> {
    const folder = isVersionControlFile ? 'version' : 'azure';
    const filePath = path.join(process.cwd(), 'src', 'tests', 'data', folder, `${jsonName}.json`);
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T;
  }

  static async jsonToObjectFromAzure<T>(jsonName: string): Promise<T[]> {
    const filePath = path.join(process.cwd(), 'src', 'tests', 'data', 'azure', `${jsonName}.json`);
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T[];
  }
}
