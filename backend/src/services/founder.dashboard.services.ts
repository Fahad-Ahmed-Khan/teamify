/** @format */

import { Task } from '../models/Task';
import Idea from '../models/Idea';

export const getFounderAnalytics = async (founderId: string) => {
  // 1. Get all startups for this founder
  const startups = await Idea.find({ founder: founderId }).select('_id title');
  const startupIds = startups.map((s) => s._id);

  // 1. Task Completion Stats
  const taskStats = await Task.aggregate([
    { $match: { startup: { $in: startupIds } } },
    {
      $group: {
        _id: '$status',
        value: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        name: '$_id',
        value: 1,
      },
    },
  ]);

  // 2. Team Stats
  const teamStats = await Task.aggregate([
    { $match: { startup: { $in: startupIds } } },
    {
      $group: {
        _id: {
          user: '$assignedTo',
          status: '$status',
        },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: '$_id.user',
        stats: {
          $push: {
            status: '$_id.status',
            count: '$count',
          },
        },
      },
    },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'user',
      },
    },
    { $unwind: '$user' },
    {
      $project: {
        name: '$user.fullName',
        assigned: {
          $sum: {
            $map: {
              input: '$stats',
              as: 's',
              in: {
                $cond: [{ $eq: ['$$s.status', 'todo'] }, '$$s.count', 0],
              },
            },
          },
        },
        completed: {
          $sum: {
            $map: {
              input: '$stats',
              as: 's',
              in: {
                $cond: [{ $eq: ['$$s.status', 'completed'] }, '$$s.count', 0],
              },
            },
          },
        },
      },
    },
  ]);

  // 3. Activity Timeline
  const activityTimeline = await Task.aggregate([
    { $match: { startup: { $in: startupIds } } },
    {
      $project: {
        date: {
          $dateToString: { format: '%Y-%m-%d', date: '$timestamp' },
        },
        status: 1,
      },
    },
    {
      $group: {
        _id: { date: '$date', status: '$status' },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: '$_id.date',
        data: {
          $push: {
            status: '$_id.status',
            count: '$count',
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        date: '$_id',
        created: {
          $sum: {
            $map: {
              input: '$data',
              as: 'd',
              in: {
                $cond: [{ $eq: ['$$d.status', 'todo'] }, '$$d.count', 0],
              },
            },
          },
        },
        completed: {
          $sum: {
            $map: {
              input: '$data',
              as: 'd',
              in: {
                $cond: [{ $eq: ['$$d.status', 'completed'] }, '$$d.count', 0],
              },
            },
          },
        },
      },
    },
    { $sort: { date: 1 } },
  ]);

  return {
    taskStats,
    teamStats,
    activityTimeline,
  };
};
