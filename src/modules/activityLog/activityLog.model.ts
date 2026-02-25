import mongoose, { Schema, Document } from 'mongoose';

export interface IActivityLog extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  activityType: 'login' | 'logout' | 'task_created' | 'task_updated' | 'task_completed' | 'file_upload' | 'file_download' | 'other';
  description: string;
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

const ActivityLogSchema: Schema = new Schema(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
    },
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    activityType: {
      type: String,
      enum: ['login', 'logout', 'task_created', 'task_updated', 'task_completed', 'file_upload', 'file_download', 'other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
    },
    ipAddress: {
      type: String,
      trim: true,
    },
    userAgent: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Index for faster queries
ActivityLogSchema.index({ employeeId: 1, createdAt: -1 });
ActivityLogSchema.index({ organizationId: 1, createdAt: -1 });

export default mongoose.model<IActivityLog>('ActivityLog', ActivityLogSchema);
