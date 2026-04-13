import mongoose, { Document, Schema } from 'mongoose';

export interface IJob extends Document {
  title: string;
  companyName: string;
  location: string;
  description: string;
  requirements: string[];
  externalApplyLink: string;
  postedAt: Date;
  jsearchId: string;
}

const JobSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    companyName: { type: String, required: true },
    location: { type: String },
    description: { type: String },
    requirements: [{ type: String }],
    externalApplyLink: { type: String, required: true },
    postedAt: { type: Date },
    jsearchId: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

export default mongoose.model<IJob>('Job', JobSchema);
