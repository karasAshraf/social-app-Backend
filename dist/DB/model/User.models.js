"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = exports.RoleEnum = exports.providerEnum = exports.GenderEnum = void 0;
const mongoose_1 = require("mongoose");
const hash_secuirt_1 = require("../../utils/secuirt/hash.secuirt");
const Email_event_1 = require("../../utils/event/Email.event");
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["male"] = "male";
    GenderEnum["famale"] = "famale";
})(GenderEnum || (exports.GenderEnum = GenderEnum = {}));
var providerEnum;
(function (providerEnum) {
    providerEnum["google"] = "google";
    providerEnum["system"] = "system";
})(providerEnum || (exports.providerEnum = providerEnum = {}));
var RoleEnum;
(function (RoleEnum) {
    RoleEnum["user"] = "user";
    RoleEnum["admin"] = "admin";
})(RoleEnum || (exports.RoleEnum = RoleEnum = {}));
const UserSchema = new mongoose_1.Schema({
    firstName: { type: String, required: true, minlength: 2, maxlength: 25 },
    lastName: { type: String, required: true },
    slug: { type: String, required: true, minlength: 5, maxlength: 51 },
    email: { type: String, required: true, unique: true },
    confirmEmailOtp: { type: String },
    confirmedAt: { type: Boolean, default: false },
    password: { type: String, required: function () {
            return this.provider === providerEnum.google ? false : true;
        } },
    porfileImage: { type: String },
    coverImage: [String],
    resertPasswordOtp: { type: String },
    chengeCredentialTime: { type: Date },
    extra: { name: String },
    phone: { type: String },
    address: { type: String },
    provider: {
        type: String,
        enum: Object.values(providerEnum),
        default: providerEnum.system
    },
    gender: { type: String, enum: GenderEnum, default: GenderEnum.male },
    role: { type: String, enum: RoleEnum, default: RoleEnum.user },
}, { timestamps: true,
    toJSON: { virtuals: true },
    strictQuery: true,
    toObject: { virtuals: true }
});
UserSchema.virtual("username").set(function (value) {
    const [firstName, lastName] = value.split(" ") || [];
    this.set({ firstName, lastName, slug: value.replaceAll(/\s+/g, "-") });
}).get(function () {
    return this.firstName + " " + this.lastName;
});
UserSchema.pre("save", async function (next) {
    this.wasNew = this.isNew;
    if (this.isModified("password")) {
        this.password = await (0, hash_secuirt_1.generateHash)(this.password);
    }
    if (this.isModified("confirmEmailOtp")) {
        this.confirmEmailOtp = await (0, hash_secuirt_1.generateHash)(this.confirmEmailOtp);
    }
    next();
});
UserSchema.post("save", async function (doc) {
    const that = this;
    if (that.wasNew && that.confirmPlinOtp) {
        Email_event_1.emailEvent.emit("confirmEmail", { to: doc.email, otp: that.confirmPlinOtp });
    }
});
UserSchema.pre(["find", "findOne"], function (next) {
    const query = this.getQuery();
    if (query.paranoid === false) {
        this.setQuery({ ...query });
    }
    else {
        this.setQuery({ ...query, freezeAT: { $exists: false } });
    }
    next();
});
exports.UserModel = mongoose_1.models.User || (0, mongoose_1.model)("User", UserSchema);
