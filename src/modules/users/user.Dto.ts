import {z} from "zod"
import { logout } from "./user.validation"

export type ILogoutReq=z.infer<typeof logout.body >