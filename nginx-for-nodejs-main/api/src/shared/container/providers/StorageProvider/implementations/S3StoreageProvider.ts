import uploadConfig from '@config/upload'
// import aws, { S3 } from 'aws-sdk'

import {
  DeleteObjectCommand,
  ObjectCannedACL,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'

import fs from 'fs'
import mime from 'mime'
import path from 'path'
import IStorageProvider from '../models/IStorageProvider'

class S3StorageProvider implements IStorageProvider {
  private client: S3Client

  constructor() {
    this.client = new S3Client({
      region: process.env.AWS_DEFAULT_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
      },
    })
  }

  public async saveFile(file: string): Promise<string> {
    const originalPath = path.resolve(uploadConfig.tmpFolder, file)
    const ContentType = mime.getType(originalPath)

    if (!ContentType) {
      throw new Error('File not found')
    }

    const fileContent = await fs.promises.readFile(originalPath)

    const putObjectParams = {
      Bucket: uploadConfig.config.aws.bucket,
      Key: file,
      ACL: 'public-read' as ObjectCannedACL, // Casting the ACL type explicitly
      Body: fileContent,
      ContentType,
    }

    try {
      await this.client.send(new PutObjectCommand(putObjectParams))
    } catch (error) {
      console.error('Upload failed:', error)
      throw error
    }

    await fs.promises.unlink(originalPath)

    return file
  }

  public async deleteFile(file: string): Promise<void> {
    const deleteObjectParams = {
      Bucket: uploadConfig.config.aws.bucket,
      Key: file,
    }

    try {
      await this.client.send(new DeleteObjectCommand(deleteObjectParams))
    } catch (error) {
      console.error('Delete failed:', error)
      throw error
    }
  }
}

export default S3StorageProvider
