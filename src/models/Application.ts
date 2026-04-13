import mongoose, { Document, Schema } from 'mongoose';

export interface IApplication extends Document {
  user: mongoose.Types.ObjectId;
  company: string;
  role: string;
  status: 'Applied' | 'Phone Screen' | 'Interview' | 'Offer' | 'Rejected';
  jdLink?: string;
  notes?: string;
  dateApplied: Date;
  salaryRange?: string;
  extractedSkillsRequired: string[];
  extractedSkillsNiceToHave: string[];
  seniority?: string;
  location?: string;
  resumeMatchScore?: number;
  resumeSuggestions: string[];
}

const ApplicationSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    status: {
      type: String,
      enum: ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    jdLink: { type: String },
    notes: { type: String },
    dateApplied: { type: Date, default: Date.now },
    salaryRange: { type: String },
    extractedSkillsRequired: [{ type: String }],
    extractedSkillsNiceToHave: [{ type: String }],
    seniority: { type: String },
    location: { type: String },
    resumeMatchScore: { type: Number, min: 0, max: 100 },
    resumeSuggestions: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model<IApplication>('Application', ApplicationSchema);
