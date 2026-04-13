import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  careerPreferences: {
    industry: string;
    expectedSalary: string;
    roleCategory: string;
  };
  professionalDetails: {
    currentEmployer: string;
    keySkills: { name: string; verified: boolean }[];
  };
  education: {
    institution: string;
    degree: string;
    year: string;
  }[];
  projects: {
    title: string;
    link: string;
    description: string;
  }[];
  subscription: {
    planType: 'free' | 'pro';
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
  };
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    careerPreferences: {
      industry: { type: String, default: '' },
      expectedSalary: { type: String, default: '' },
      roleCategory: { type: String, default: '' },
    },
    professionalDetails: {
      currentEmployer: { type: String, default: '' },
      keySkills: [
        {
          name: { type: String, required: true },
          verified: { type: Boolean, default: false },
        },
      ],
    },
    education: [
      {
        institution: { type: String, required: true },
        degree: { type: String, required: true },
        year: { type: String, required: true },
      },
    ],
    projects: [
      {
        title: { type: String, required: true },
        link: { type: String, default: '' },
        description: { type: String, default: '' },
      },
    ],
    subscription: {
      planType: { type: String, enum: ['free', 'pro'], default: 'free' },
      stripeCustomerId: { type: String },
      stripeSubscriptionId: { type: String }
    },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
