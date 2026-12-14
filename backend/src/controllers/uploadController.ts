import { Request, Response } from 'express';
import { ApiError } from '../utils/ApiError';
import { created } from '../utils/http';
import { publicUrlFor, fileKindFor } from '../middleware/upload';

export async function uploadFile(req: Request, res: Response) {
  if (!req.file) throw ApiError.badRequest('Please choose a file to upload.');

  return created(res, {
    url: publicUrlFor(req.file.filename),
    fileType: fileKindFor(req.file.mimetype),
    sizeBytes: req.file.size,
    originalName: req.file.originalname,
  });
}
