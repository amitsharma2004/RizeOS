import mongoose, { Schema, Document } from 'mongoose';

export interface IAIScore extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  scoreType: 'productivity' | 'quality' | 'collaboration' | 'efficiency' | 'overall';
  score: number;
  maxScore: number;
  metrics: {
    tasksCompleted?: number;
    averageCompletionTime?: number;
    onTimeDelivery?: number;
    qualityRating?: number;
    collaborationScore?: number;
  };
  period: {
    startDate: Date;
    endDate: Date;
  };
  calculatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AIScoreSchema: Schema = new Schema(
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
    scoreType: {
      type: String,
      enum: ['productivity', 'quality', 'collaboration', 'efficiency', 'overall'],
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    maxScore: {
      type: Number,
      required: true,
      default: 100,
    },
    metrics: {
      tasksCompleted: {
        type: Number,
        min: 0,
      },
      averageCompletionTime: {
        type: Number,
        min: 0,
      },
      onTimeDelivery: {
        type: Number,
        min: 0,
        max: 100,
      },
      qualityRating: {
        type: Number,
        min: 0,
        max: 100,
      },
      collaborationScore: {
        type: Number,
        min: 0,
        max: 100,
      },
    },
    period: {
      startDate: {
        type: Date,
        required: true,
      },
      endDate: {
        type: Date,
        required: true,
      },
    },
    calculatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
AIScoreSchema.index({ employeeId: 1, scoreType: 1, 'period.endDate': -1 });
AIScoreSchema.index({ organizationId: 1, 'period.endDate': -1 });

export default mongoose.model<IAIScore>('AIScore', AIScoreSchema);
