import { CreateOptions, FlattenMaps, HydratedDocument, Model, UpdateQuery
  ,ProjectionType,QueryOptions ,RootFilterQuery,
  UpdateWriteOpResult,MongooseUpdateQueryOptions,FilterQuery, Types,
  DeleteResult,
  PopulateOptions} from "mongoose";


export abstract class DataBaseRepositor<TDocument>{

constructor(protected readonly model:Model<TDocument>){}

// async findOne({filter,select,options}:{
//     filter?: RootFilterQuery<TDocument>,
//       select?: ProjectionType<TDocument> | null,
//       options?: QueryOptions<TDocument>
//     }):Promise <HydratedDocument<FlattenMaps<TDocument>>
//     |HydratedDocument<TDocument>|
//     null>
//       {
//  const document =this.model.findOne(filter||{}).select(select||"")
//  if (options?.lean) {
//        document.lean(options?.lean)
//  }
//  return await document.exec()
    

// }

async findOne({
  filter,
  select,
  options,
}: {
  filter: FilterQuery<TDocument>;
  select?: ProjectionType<TDocument> | null;
  options?: QueryOptions<TDocument> & { paranoid?: boolean };
}): Promise<HydratedDocument<TDocument> | null> {
  const query = this.model.findOne(filter).select(select || "");

  if (options) {
    query.setOptions(options); // دي أهم خطوة
  }

  return query.exec();
}
// الحل المقترح لتنفيذ دالة find
async find({
  filter,
  select,
  options,
}: {
  filter?: RootFilterQuery<TDocument>;
  select?: ProjectionType<TDocument> | null;
  options?: QueryOptions<TDocument>;
// 💡 ملاحظة: نوع الإرجاع يجب أن يكون مصفوفة
}): Promise<HydratedDocument<TDocument>[]> { 
  
  // ✅ التصحيح: استبدل findOne بـ find 
  const document = this.model.find(filter || {}).select(select || "");
if (options?.populate) {
  document.populate(options.populate as PopulateOptions[])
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

  // دالة find ترجع مصفوفة (Array)
  return await document.exec(); 
}


async findById({
  id,
  select,
  options,
}: {
  id: Types.ObjectId;
  select?: ProjectionType<TDocument> | null;
  options?: QueryOptions<TDocument>;
}): Promise<
  HydratedDocument<FlattenMaps<TDocument>> |
  HydratedDocument<TDocument> |
  null
> {
  const document = this.model.findById(id, select, options);

  if (options?.lean) {
    document.lean(options.lean);
  }

  return document;
}



async insertMany({data}:{data:Partial<TDocument>[]
}):Promise<HydratedDocument<TDocument>[]> {
    return await this.model.insertMany(data) as HydratedDocument<TDocument>[]

}

async create({data,options}:{data:Partial<TDocument>[]
    ,options?:CreateOptions|undefined
}):Promise<HydratedDocument<TDocument>[]|undefined> {
    return await this.model.create(data,options)

}


async updataOne({filter,update,options}:{ filter: RootFilterQuery<TDocument>,
      update: UpdateQuery<TDocument> ,
      options?:  MongooseUpdateQueryOptions<TDocument> | null
    }):Promise<UpdateWriteOpResult>{
return  await this.model.updateOne(filter,{...update,$inc:{_v:1}},options)

}

async findByIdAndUpdate(
  id: Types.ObjectId,
  update: UpdateQuery<TDocument>,
  options?: QueryOptions<TDocument> & { paranoid?: boolean }
): Promise<HydratedDocument<TDocument> | null> {
  const query = this.model.findByIdAndUpdate(id, update, {
    new: true, // يرجع النسخة بعد التعديل
    ...options,
  });

  if (options) {
    query.setOptions(options); // مهمة لو عندك paranoid
  }

  return query.exec();
}


async findOneAndUpdate(
 filter: RootFilterQuery<TDocument>,
  update?: UpdateQuery<TDocument>,
  options?: QueryOptions<TDocument> & { paranoid?: boolean }
): Promise<HydratedDocument<TDocument> | null> {
  const query = this.model.findByIdAndUpdate(filter, update, {
    new: true, // يرجع النسخة بعد التعديل
    ...options,
  });

  if (options) {
    query.setOptions(options); // مهمة لو عندك paranoid
  }

  return query.exec();
}







   async deleteMany({
        filter
    }: {
        filter: RootFilterQuery<TDocument>,
    }): Promise<DeleteResult> {
        
        const result = await this.model.deleteMany(filter).exec();
        
        return result;
    }
    

       async deleteOne({
        filter
    }: {
        filter: RootFilterQuery<TDocument>,
    }): Promise<DeleteResult> {
        
        const result = await this.model.deleteOne(filter).exec();
        
        return result;
    }



   async findOneAndDelete({
        filter
    }: {
        filter: RootFilterQuery<TDocument>,
    }): Promise<HydratedDocument<TDocument>|null> {
        
        const result = await this.model.findByIdAndDelete(filter).exec();
        
        return result;
    }


}




    