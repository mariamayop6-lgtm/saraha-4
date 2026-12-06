import {Router} from "express";
import {toBytes, uploadFile} from "../../common/multer/multer.js";
import {fileValidation} from "../../middleware/file-validation.middleware.js";

export const userRouter: Router = Router();

userRouter.post('/upload-profile-pic',
  outhGuard,
    uploadFile('pp', toBytes(5, 'MB')),
  fileValidation,
  userController.uploadProfilePicture
);
