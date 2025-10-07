"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const post_repository_1 = require("../../DB/repository/post.repository");
const post_model_1 = require("../../DB/model/post.model");
const user_repository_1 = require("../../DB/repository/user.repository");
const User_models_1 = require("../../DB/model/User.models");
const err_respons_1 = require("../../utils/respons/err.respons");
const uuid_1 = require("uuid");
class postservice {
    userModel = new user_repository_1.UserRepository(User_models_1.UserModel);
    postModel = new post_repository_1.PostRepository(post_model_1.postModel);
    constructor() { }
    createPost = async (req, res) => {
        if (req.body.tags?.length &&
            ((await this.userModel.find({ filter: { _id: { $in: req.body.tags } } }))
                .length === req.body.tags.length)) {
            throw new err_respons_1.BadReqExpcation("some methion user are Not Exist");
        }
        let assetaFolderId = (0, uuid_1.v4)();
        let attachements = [];
        if (req.files?.length) {
            attachements = req.files
                .map(file => `/uploads/${file.filename}`);
        }
        console.log(attachements);
        const [post] = (await this.postModel.create({
            data: [
                {
                    ...req.body,
                    attachements,
                    assetaFolderId,
                    createBy: req.user._id
                }
            ]
        })) || [];
        if (!post) {
            throw new err_respons_1.BadReqExpcation("fail to create this post");
        }
        return res.status(201).json({ message: "created post successfully" });
    };
    likePost = async (req, res) => {
        const { postId } = req.params;
        const { action } = req.query;
        let update = {
            $addToSet: { likes: req.user?._id }
        };
        if (action === post_model_1.LikeActionEnum.unlike) {
            update = { $pull: { likes: req.user?._id } };
        }
        const post = await this.postModel.findOneAndUpdate({
            filter: { _id: postId },
            update
        });
        if (!post) {
            throw new err_respons_1.NotFountExpcation("Invaild Post Not exists");
        }
        return res.status(200).json({ message: "Done" });
    };
}
exports.default = new postservice();
