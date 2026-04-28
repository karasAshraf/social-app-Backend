
import { model, models, Types,Schema ,HydratedDocument } from "mongoose";
import { generateHash } from "../../utils/secuirt/hash.secuirt";
import { emailEvent } from "../../utils/event/Email.event";


// import { generateHash } from "../../utils/secuirt/hash.secuirt";
// import { emailEvent } from "../../utils/event/Email.event";



export type HUserDocumet= HydratedDocument<IUser>
export enum GenderEnum{
    male= "male",
    famale="famale"
}
export enum providerEnum{
    google="google",
    system="system"
}

export enum RoleEnum{
    user="user",
    admin="admin",
    superAdmin="superAdmin"
}

export interface IUser{

firstName:string;
lastName:string;
username?:string;
provider:providerEnum;
email:string;
confirmEmailOtp?:string;
confirmedAt?:boolean;
slug:string;
password:string;
resertPasswordOtp?:string;
chengeCredentialTime?:Date;
porfileImage?:string;
coverImage?:string;
phone?:string;
address?:string;
gender:GenderEnum;
role:RoleEnum;
extra:{name:string};
friends?:Types.ObjectId[];
createdAt?:Date;
updateAt?:Date;
// freezeAT?:Date;
}

const UserSchema= new Schema<IUser>({



    firstName: { type: String, required: true, minlength: 2, maxlength: 25 },
    lastName: { type: String, required: true },

  slug: { type: String, required: true,minlength: 5, maxlength: 51 },


    email: { type: String, required: true, unique: true },
    confirmEmailOtp: { type: String },
  confirmedAt: { type:Boolean,default:false},

    password: { type: String, required: function () {
        return this.provider===providerEnum.google?false:true 
    } },
  porfileImage:{type:String},
  coverImage:[String],


    resertPasswordOtp: { type: String },
    chengeCredentialTime: { type: Date },
 extra:{name:String},
    phone: { type: String },
    address: { type: String },
    provider: { 
    type: String, 
    enum: Object.values(providerEnum), // 👈 array من القيم
    default: providerEnum.system 
  },
    gender:{type:String, enum:GenderEnum,default:GenderEnum.male},
    role:{type:String,enum:RoleEnum,default:RoleEnum.user},
  friends:[{type:Schema.Types.ObjectId,ref:"User"}],

},
 {timestamps:true,
toJSON:{virtuals:true},
strictQuery:true,
toObject:{virtuals:true}
})
UserSchema.virtual("username").set(function (value:string) {
   const [firstName,lastName]=value.split(" ")||[]
   this.set({firstName,lastName,slug:value.replaceAll(/\s+/g, "-")})
}).get(function(){
    return this.firstName+" " +this.lastName
})
 //middleware hooks

UserSchema.pre("save", async function (
  this: HUserDocumet&{wasNew:boolean,confirmPlinOtp:string},
  next){
      this.wasNew = this.isNew; 
    
if (this.isModified("password")){
  this.password= await generateHash(this.password)
}
if(this.isModified("confirmEmailOtp")){
this.confirmEmailOtp= await generateHash(this.confirmEmailOtp as string)
}
  next()
})

UserSchema.post("save", async function (doc) { 
    const that = this as HUserDocumet&{wasNew:boolean,confirmPlinOtp:string}

    // استخدم that.wasNew الموثوقة للتأكد من أنه إنشاء جديد
    if (that.wasNew && that.confirmPlinOtp) {
        emailEvent.emit("confirmEmail",{to:doc.email,otp:that.confirmPlinOtp})
    }
    
    // لا تستدعي next() لأنك لم تستقبلها هنا
})

UserSchema.pre(["find","findOne"], function (next) {
  const query = this.getQuery();

  if (query.paranoid === false) {
    // رجّع كل حاجة عادي
    this.setQuery({ ...query });
  } else {
    // استبعد اللي عندهم freezeAT
    this.setQuery({ ...query, freezeAT: { $exists: false } });
  }

  next();
});


export const UserModel = models.User|| model<IUser>("User",UserSchema)

