"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBaseRepositor = void 0;
class DataBaseRepositor {
    model;
    constructor(model) {
        this.model = model;
    }
    async findOne({ filter, select, options, }) {
        const query = this.model.findOne(filter).select(select || "");
        if (options) {
            query.setOptions(options);
        }
        return query.exec();
    }
    async find({ filter, select, options, }) {
        const document = this.model.find(filter || {}).select(select || "");
        if (options?.populate) {
            document.populate(options.populate);
        }
        if (options?.lean) {
            document.lean(options.lean);
        }
        if (options?.skip) {
            document.skip(options.skip);
        }
        if (options?.limit) {
            document.limit(options.limit);
        }
        return await document.exec();
    }
    async findById({ id, select, options, }) {
        const document = this.model.findById(id, select, options);
        if (options?.lean) {
            document.lean(options.lean);
        }
        return document;
    }
    async insertMany({ data }) {
        return await this.model.insertMany(data);
    }
    async create({ data, options }) {
        return await this.model.create(data, options);
    }
    async updataOne({ filter, update, options }) {
        return await this.model.updateOne(filter, { ...update, $inc: { _v: 1 } }, options);
    }
    async findByIdAndUpdate(id, update, options) {
        const query = this.model.findByIdAndUpdate(id, update, {
            new: true,
            ...options,
        });
        if (options) {
            query.setOptions(options);
        }
        return query.exec();
    }
    async findOneAndUpdate(filter, update, options) {
        const query = this.model.findByIdAndUpdate(filter, update, {
            new: true,
            ...options,
        });
        if (options) {
            query.setOptions(options);
        }
        return query.exec();
    }
    async deleteMany({ filter }) {
        const result = await this.model.deleteMany(filter).exec();
        return result;
    }
    async deleteOne({ filter }) {
        const result = await this.model.deleteOne(filter).exec();
        return result;
    }
    async findOneAndDelete({ filter }) {
        const result = await this.model.findByIdAndDelete(filter).exec();
        return result;
    }
}
exports.DataBaseRepositor = DataBaseRepositor;
