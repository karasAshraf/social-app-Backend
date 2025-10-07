"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const post_repository_1 = require("../../DB/repository/post.repository");
const post_model_1 = require("../../DB/model/post.model");
const user_repository_1 = require("../../DB/repository/user.repository");
const User_models_1 = require("../../DB/model/User.models");
const comment_repository_1 = require("../../DB/repository/comment.repository");
const comment_1 = require("../../DB/model/comment");
const err_respons_1 = require("../../utils/respons/err.respons");
class CommentService {
    constructor() { }
    postModel = new post_repository_1.PostRepository(post_model_1.postModel);
    userModel = new user_repository_1.UserRepository(User_models_1.UserModel);
    commentModel = new comment_repository_1.CommentRepository(comment_1.commentModel);
    postAvailability(req) {
        const userId = req.user?._id;
        return [
            { availability: 'public' },
            { availability: 'private', createdBy: userId },
        ];
    }
    createComment = async (req, res) => {
        const { postId } = req.params;
        const post = await this.postModel.findOne({
            filter: {
                _id: postId,
                allowcomments: post_model_1.Allowcomments.allow,
                $or: this.postAvailability(req)
            }
        });
        if (!post) {
            throw new err_respons_1.NotFountExpcation("file to find matching result");
        }
        if (req.body.tags?.length &&
            ((await this.userModel.find({ filter: { _id: { $in: req.body.tags } } }))
                .length === req.body.tags.length)) {
            throw new err_respons_1.BadReqExpcation("some methion user are Not Exist");
        }
        let attachements = [];
        if (req.files?.length) {
            attachements = req.files
                .map(file => `/uploads/${file.filename}`);
        }
        console.log(attachements);
        const [comment] = (await this.postModel.create({
            data: [
                {
                    ...req.body,
                    attachements,
                    postId,
                    createBy: req.user._id
                }
            ]
        })) || [];
        if (!comment) {
            throw new err_respons_1.BadReqExpcation("fail to create this commet");
        }
        return res.status(201).json({ message: "Done" });
    };
    replyonComment = async (req, res) => {
        const { postId, commentId } = req.params;
        const comment = await this.commentModel.findOne({
            filter: {
                _id: commentId,
                postId,
            },
            options: {
                populate: [{
                        path: "postId",
                        match: {
                            allawComments: post_model_1.Allowcomments.allow,
                            $or: this.postAvailability(req)
                        }
                    }]
            }
        });
        if (!comment?.postId) {
            throw new err_respons_1.NotFountExpcation("file to find matching result");
        }
        if (req.body.tags?.length &&
            ((await this.userModel.find({ filter: { _id: { $in: req.body.tags } } }))
                .length === req.body.tags.length)) {
            throw new err_respons_1.BadReqExpcation("some methion user are Not Exist");
        }
        let attachements = [];
        if (req.files?.length) {
            attachements = req.files
                .map(file => `/uploads/${file.filename}`);
        }
        console.log(attachements);
        const [reply] = (await this.postModel.create({
            data: [
                {
                    ...req.body,
                    attachements,
                    postId,
                    commentId,
                    createBy: req.user._id
                }
            ]
        })) || [];
        if (!reply) {
            throw new err_respons_1.BadReqExpcation("fail to create this commet");
        }
        return res.status(201).json({ message: "Done" });
    };
}
exports.default = new CommentService();
