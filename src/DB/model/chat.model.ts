import { HydratedDocument, model, Types, models, Schema } from "mongoose";

export type HChatDocument = HydratedDocument<ICaht>;
export type HMassageDocument = HydratedDocument<IMessages>;

export interface IMessages {
  content: string;
  createBy: Types.ObjectId;
  createAt?: Date;
  updateAt?: Date;
}

export interface ICaht {
  // one-to-one (person chat)
  particponts: Types.ObjectId[];
  messages: IMessages[];
  // group chat
  group?: string;
  group_image?: string;
  roomId?: string;
  // common
  createBy: Types.ObjectId;
  createAt: Date;
  updateAt?: Date;
}

export const messageSchema = new Schema<IMessages>(
  {
    content: {
      type: String,
      required: true,
      maxLength: 5000000,
      minLength: 2,
    },
    createBy: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
  },
  { timestamps: true }
);

export const ChatSchema = new Schema<ICaht>(
  {
    particponts: [
      {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User",
      },
    ],
    createBy: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    group: String,
    group_image: String,
    roomId: {
      type: String,
      required: function (this: ICaht): boolean {
        // مثلا يكون مطلوب لو المحادثة Group
        return Boolean(this.group);
      },
    },
    messages: [messageSchema],
  },
  {}
);

export const ChatModel = models.Chat || model<ICaht>("Chat", ChatSchema);
