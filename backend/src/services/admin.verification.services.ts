/** @format */

import { Verification } from '../models/Verification';
import User from '../models/User';

export const getAllVerificationsByAdmin = async (role: string) => {
  return await Verification.find({ role: role })
    .populate('user', 'fullName email profilePicture role')
    .sort({ createdAt: -1 }) // newest first
    .lean();
};

export const updateVerificationStatus = async (
  verificationId: string,
  status: 'approved' | 'rejected',
  adminId: string,
) => {
  const updatedVerification = await Verification.findByIdAndUpdate(
    verificationId,
    {
      status,
      reviewedAt: new Date(),
      reviewedBy: adminId,
    },
    { new: true },
  ).populate('user', 'fullName email');

  if (status === 'approved' && updatedVerification?.user?._id) {
    await User.findByIdAndUpdate(updatedVerification.user?._id, {
      isVerified: true,
    });
  }

  return updatedVerification;
};
