import {z} from "zod"
import { likePost } from "./post.validation"

export type LikePostQurey =z.infer<typeof likePost.query >