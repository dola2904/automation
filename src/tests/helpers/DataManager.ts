import fs from 'fs-extra';
import path from 'path';
import  Store  from './store/Store';
import  JsonReader  from './JsonReader';
import  AzureBlobHelper  from './AzureBlobHelper';
import  RunProcedureModel from './dataManagerEntities/RunProceduteModel';
import  VersionControl from './dataManagerEntities/VersionControl';
import ConnectionSettings from './ConnectionSettings';
import  amqp  from 'amqplib';

export class DataManager {
  private readonly directory = path.resolve('./src/tests/data/azure');
  private readonly versionControlDirectory = path.resolve('./src/tests/data/version');
  //private readonly versionControlDirectory = path.join(process.cwd(), 'src', 'tests', 'data', 'version');

  public async setupTestDataFromAzure(): Promise<void> {
    const isUpToDate = await this.validateFileVersion();
    if (isUpToDate) return;

    const azureFileVersion = await JsonReader.parseJsonToObjectFromAzure<VersionControl>('VersionControl', true);

    await this.deletePreviousDownloadedFiles();
    for (const file of azureFileVersion.DataScripts) {
      await this.downloadDataFileFromAzure(file.Name);
      console.log('Se descargó el archivo: ' + file.Name);
    }

    console.log("\n**FIN**\n");
  }

  private async validateFileVersion(): Promise<boolean> {
    const fileName = 'VersionControl';
    const localHash = Store.getValue('LocalFileVersion');

    await this.deletePreviousDownloadedVersionControlFile(fileName);
    await this.downloadVersionControlFileFromAzure(fileName);

    const azureFileVersion = await JsonReader.parseJsonToObjectFromAzure<VersionControl>(fileName, true);

    if (azureFileVersion.HashVersion !== localHash) {
      Store.writePermanentValue('LocalFileVersion', azureFileVersion.HashVersion);
      console.log("****Se van a comenzar a descargar archivos****\n");
      return false;
    }

    return true;
  }

  private async downloadDataFileFromAzure(fileName: string): Promise<void> {
    const result = await AzureBlobHelper.downloadFile(
      AzureBlobHelper.connectStr,
      'automationtestdata',
      '',
      this.directory,
      `${fileName}.json`
    );

    if (!result) {
      console.log('No se pudo descargar el archivo: ' + fileName);
    }
  }

  private async downloadVersionControlFileFromAzure(fileName: string): Promise<void> {
    const result = await AzureBlobHelper.downloadFile(
      AzureBlobHelper.connectStr,
      'automationtestdata',
      '',
      this.versionControlDirectory,
      `${fileName}.json`
    );

    if (!result) {
      console.log('No se pudo descargar el archivo: ' + fileName);
    }
  }

  private async deletePreviousDownloadedFiles(): Promise<void> {
    await fs.emptyDir(this.directory);
  }

  private async deletePreviousDownloadedVersionControlFile(fileName: string): Promise<void> {
    const filePath = path.join(this.versionControlDirectory, `${fileName}.json`);
    if (await fs.pathExists(filePath)) {
      await fs.remove(filePath);
    }
  }

  public static async runProcedure(procedureModel: RunProcedureModel): Promise<void> {
    const jsonReader = new JsonReader<ConnectionSettings>();
    const settings = await jsonReader.parseJsonToObject('DbSettings');

    const QUEUE_NAME = 'run-procedure-automatinc-testing';
    const message = JSON.stringify(procedureModel);

    try {
      const connection = await amqp.connect({
        protocol: 'amqp',
        hostname: new URL(settings.RabbitURL).hostname,
        username: settings.RabbitUserName,
        password: settings.RabbitPassword,
      });

      const channel = await connection.createChannel();
      await channel.assertQueue(QUEUE_NAME);
      await channel.sendToQueue(QUEUE_NAME, Buffer.from(message));
      console.log(`[x] Sent '${message}'`);

      await channel.close();
      await connection.close();
    } catch (error) {
      console.error('Error sending to queue:', error);
    }
  }
}
