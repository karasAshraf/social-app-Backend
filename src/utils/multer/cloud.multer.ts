// import multer from "multer";
// import { BadReqExpcation } from "../respons/err.respons";
// import { Request } from "express"; // يجب استيراد Request من 'express' لاستخدامها في fileFilter
// import os from "os";
// import path from "node:path"
// import {v4  as uuidv4} from "uuid"
// /**
//  * تعداد لتحديد طريقة تخزين الملفات
//  */
// export enum storageEnum {
//   memory = "memory", // للتخزين المؤقت في الذاكرة (مناسب للرفع إلى الخدمات السحابية)
//   disk = "disk",     // للتخزين المحلي على القرص
// }

// /**
//  * قائمة بأنواع الملفات المسموح بها (MIME types)
//  */
// export const fileValidation = {
//   image: ["image/jpeg", "image/png", "image/jpg"],
//   video: ["video/mp4", "video/mkv", "video/quicktime"],
// };

// /**
//  * دالة مصنع (Factory Function) لتهيئة Multer Middleware
//  *
//  * @param storageApproach طريقة التخزين (memory/disk)
//  * @param validation مصفوفة من أنواع MIME المسموح بها
//  * @param maxSize الحد الأقصى للحجم بالميغابايت
//  * @returns Multer instance
//  */

// export const cloudMulterUpload = ({
//   storageApproach = storageEnum.memory,
//   validation = [],
//   maxSize = 2, // القيمة الافتراضية 2 ميغابايت
// }: {
//   storageApproach?: storageEnum;
//   validation?: string[];
//   maxSize?: number;
// }): multer.Multer => {

//   // 1. اختيار آلية التخزين (الذاكرة أو القرص)
// const storage =
//   storageApproach === storageEnum.memory
//     ? multer.memoryStorage()
//     : multer.diskStorage({
//         destination: path.join(__dirname, "../uploads"), // 👈 فولدر uploads جوه src
//         filename: (req, file, cb) => {
//           cb(null, `${uuidv4()}-${file.originalname}`);
         
//         }
//       });

//   // 2. دالة الفلترة للتحقق من نوع الملف (fileFilter)
//   function fileFilter(
//     // ملاحظة: قمت بتغيير Express.Request إلى Request المستوردة لضمان صحة TypeScript
//     req: Request, 
//     file: Express.Multer.File,
  
//     cb: multer.FileFilterCallback
//   ) {
//     // التحقق من أن نوع الملف غير موجود في قائمة الأنواع المسموح بها
//     if (!validation.includes(file.mimetype)) {
//       // إذا كان غير صالح، نرسل خطأ مخصص (Bad Request)
//       return cb(
//         new BadReqExpcation("Validation Error", {
//           validationError: [
//             {
//               key: "file",
//               issue: [{ path: "file", message: "Invalid file format" }],
//             },
//           ],
//         })
//       );
//     }

//     // إذا كان نوع الملف صالحاً، نقبل الملف
//     cb(null, true);
//   }

//   // 3. إرجاع مثيل Multer مهيأ بالإعدادات
//   return multer({
//     storage,
//     // تحويل الحجم من ميغابايت إلى بايت (1024 * 1024)
//     // limits: { fileSize: maxSize * 1024 * 1024 }, 
//     fileFilter,
//   });
// };

import multer from "multer";
import { BadReqExpcation } from "../respons/err.respons";
import { Request } from "express";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

// ✅ __dirname موجود طبيعي في CommonJS/TS
const uploadPath = path.join(__dirname, "../uploads");

// ✅ نتأكد إن فولدر uploads موجود
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

/**
 * تعداد لتحديد طريقة تخزين الملفات
 */
export enum storageEnum {
  memory = "memory", // للتخزين المؤقت في الذاكرة (مناسب للرفع إلى الخدمات السحابية)
  disk = "disk",     // للتخزين المحلي على القرص
}

/**
 * قائمة بأنواع الملفات المسموح بها (MIME types)
 */
export const fileValidation = {
  image: ["image/jpeg", "image/png", "image/jpg"],
  video: ["video/mp4", "video/mkv", "video/quicktime"],
};

/**
 * دالة مصنع (Factory Function) لتهيئة Multer Middleware
 *
 * @param storageApproach طريقة التخزين (memory/disk)
 * @param validation مصفوفة من أنواع MIME المسموح بها
 * @param maxSize الحد الأقصى للحجم بالميغابايت
 * @returns Multer instance
 */
export const cloudMulterUpload = ({
  storageApproach = storageEnum.memory,
  validation = [],
  maxSize = 2, // القيمة الافتراضية 2 ميغابايت
}: {
  storageApproach?: storageEnum;
  validation?: string[];
  maxSize?: number;
}): multer.Multer => {

  // 1. اختيار آلية التخزين (الذاكرة أو القرص)
  const storage =
    storageApproach === storageEnum.memory
      ? multer.memoryStorage()
      : multer.diskStorage({
          destination: uploadPath, // ✅ فولدر uploads
          filename: (req, file, cb) => {
            cb(null, `${uuidv4()}-${file.originalname}`);
          },
        });

  // 2. دالة الفلترة للتحقق من نوع الملف (fileFilter)
  function fileFilter(
    req: Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback
  ) {
    if (!validation.includes(file.mimetype)) {
      return cb(
        new BadReqExpcation("Validation Error", {
          validationError: [
            {
              key: "file",
              issue: [{ path: "file", message: "Invalid file format" }],
            },
          ],
        })
      );
    }
    cb(null, true);
  }

  // 3. إرجاع مثيل Multer مهيأ بالإعدادات
  return multer({
    storage,
    limits: { fileSize: maxSize * 1024 * 1024 },
    fileFilter,
  });
};
