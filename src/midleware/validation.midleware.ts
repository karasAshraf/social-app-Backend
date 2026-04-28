import { NextFunction, Request, Response } from "express";
import {  ZodError, ZodType } from "zod";
import { BadReqExpcation } from "../utils/respons/err.respons";
import {z} from "zod"
import { authentcation } from "./authentication.Middleware";
type ReqType = keyof Request;
type SchemaType = Partial<Record<ReqType, ZodType>>;

export const validitionMiddlware = (schema: SchemaType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const validationError: Array<{
      key: ReqType;
      issue: {
        message: string;
        path: string | number | symbol | undefined;
      }[];
    }> = [];

    for (const key of Object.keys(schema) as ReqType[]) {
      if (!schema[key]) continue;

      const validationResult = schema[key]?.safeParse(req[key as keyof Request]);
      if (!validationResult?.success) {
        const error = validationResult?.error as ZodError;

        validationError.push({
          key,
          issue: error.issues.map(issue => ({
            message: issue.message,
            path: issue.path.join(".")
          }))
        });
      }
    }

    if (validationError.length) {
      throw new BadReqExpcation("validation Error", { validationError });
    }

    next()  ;
  };
};

export const generalFieds={
  username:z.string().min(2).max(20),
  email: z.email(),
password:z.string()
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/,
      "Password must be at least 8 characters, contain an uppercase, a lowercase, and a number"
    ),
 otp: z.string().regex(/^\d{6}$/),
  confirmPassword: z.string(),
  id:z.string(),





}