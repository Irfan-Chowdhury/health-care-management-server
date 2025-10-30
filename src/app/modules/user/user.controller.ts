import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { UserService } from "./user.service";
import sendResponse from "../../shared/sendResponse";
import { fileUploader } from "../../helper/fileUploader";

const createPatient = catchAsync(async (req: Request, res: Response) => {

    // console.log("Uploaded File :", req.file);       // ✅ Should not be undefined
    // console.log("Validated Body :", req.body);
  
    // // If you want to upload to Cloudinary:
    // if (req.file) {
    //    const result = await fileUploader.uploadToCloudinary(req.file);
    //    console.log("Cloudinary Upload:", result);
    // }

    // const result = await UserService.createPatient(req.body);
    const result = await UserService.createPatient(req);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Patient created successfully!",
        data: result
    })
})

export const UserController = {
    createPatient
}