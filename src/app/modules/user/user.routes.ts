import express, { NextFunction, Request, Response } from 'express'
import { UserController } from './user.controller';
import { UserValidation } from './user.validation';
import { fileUploader } from '../../helper/fileUploader';

const router = express.Router();

router.post(
    "/create-patient",
    // UserController.createPatient,
    fileUploader.upload.single('file'),
    (req: Request, res: Response, next: NextFunction) => {
        req.body = UserValidation.createPatientValidationSchema.parse(
          JSON.parse(req.body.data)
        );
        return UserController.createPatient(req, res, next);
      }
    // (req: Request, res: Response, next: NextFunction) => {
    //     req.body = UserValidation.createPatientValidationSchema.parse(JSON.parse(req.body.data))
    //     return UserController.createPatient(req, res, next)
    // }
)

export const userRoutes = router;