
import multer, { diskStorage } from "multer";
import { AppError } from "../db/errorr/errorr";

export function toBytes(size, unit) {
    switch (unit) {
        case "MB":
            return size * 1024 * 1024;
        case "KB":
            return size * 1024;
        case "B":
            return size;
        default:
            return 0;
    }
}

export function multerUpLoad(fileSize = toBytes(5, "MB")) {
    return multer({
        limits: {
            fileSize: fileSize
        },

        fileFilter: function (req, file, cb) {
            let allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp",
                "image/gif"
            ];

            if (!allowedTypes.includes(file.mimetype)) {
                return cb(
                    new AppError("invalid file format", 400),
                    false
                );
            }

            cb(null, true);
        },

        storage: diskStorage({
            destination: "upLoads",

            filename: function (req, file, cb) {
                file.originalname =
                    file.originalname.replace(/\s+/g, "-");

                cb(
                    null,
                    `${Date.now()}-${file.originalname}`
                );
            }
        })
    });
}

export function uploadFile(fileName) {
    return multerUpLoad().single(fileName);
}

export function uploadFiles(fileName, maxCount = 10) {
    return multerUpLoad().array(fileName, maxCount);
}


