/** @format */

import Idea from '../models/Idea';
import { Task } from '../models/Task';

export const getTasksByFounder = async (id: string) => {
  return await Task.find({ createdBy: id })
    .populate('assignedTo')
    .populate('createdBy');
};

export const getTeamPerformaceByFounder = async (id: string) => {
  const startups = await Idea.find({ founder: id }).select('_id');
  const startupIds = startups.map((item) => item._id);

  const performance = await Task.aggregate([
    { $match: { startup: { $in: startupIds } } },
    {
      $group: {
        _id: '$assignedTo',
        totalTasks: { $sum: 1 },
        completedTasks: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] },
        },
        inProgressTasks: {
          $sum: { $cond: [{ $eq: ['$status', 'todo'] }, 1, 0] },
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
        userId: '$_id',
        fullName: '$user.fullName',
        avatar: '$user.profilePicture.url',
        totalTasks: 1,
        completedTasks: 1,
        completionRate: {
          $cond: [
            { $eq: ['$totalTasks', 1] },
            0,
            { $divide: ['$completedTasks', '$totalTasks'] },
          ],
        },
      },
    },
    {
      $sort: { completionRate: -1 },
    },
  ]);

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  return performance;
};

export const getTimelineByFounder = async (id: string) => {
  const startups = await Idea.find({ founder: id }).select('_id');
  const startupIds = startups.map((item) => item._id);
  const timeline = await Task.aggregate([
    { $match: { startup: { $in: startupIds } } },
    {
      $project: {
        date: {
          $dateToString: { format: '%Y-%m-%d', date: '$timestamp' },
        },
        title: 1,
        description: 1,
        status: 1,
        assignedTo: 1,
        createdAt: 1,
      },
    },
    {
      $group: {
        // Added $group operator
        _id: '$date',
        events: {
          $push: {
            id: '$_id',
            title: '$title',
            description: '$description',
            status: '$status',
            assignedTo: '$assignedTo',
            createdAt: '$createdAt',
          },
        },
      },
    },
    { $sort: { _id: -1 } },
    {
      $lookup: {
        from: 'users',
        localField: 'events.assignedTo',
        foreignField: '_id',
        as: 'userDetails',
      },
    },
    {
      $project: {
        // Added $project operator
        date: '$_id',
        events: {
          $map: {
            input: '$events',
            as: 'event',
            in: {
              $mergeObjects: [
                '$$event',
                {
                  assignedUser: {
                    $arrayElemAt: [
                      '$userDetails',
                      {
                        $indexOfArray: [
                          '$userDetails._id',
                          '$$event.assignedTo',
                        ],
                      },
                    ],
                  },
                },
              ],
            },
          },
        },
      },
    },
  ]);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  return timeline;
};
