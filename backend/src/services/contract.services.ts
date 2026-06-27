/** @format */

import { FilterQuery, HydratedDocument } from 'mongoose';
import { Contract, IContract, ITerms } from '../models/Contract';
import User from '../models/User';
import { PopulatedContract } from '../types/contracts';
import ErrorHandler from '../utils/errorHandler';

interface FetchContractsOptions {
  userId: string;
  role: 'founder' | 'skiller';
  status?: 'pending' | 'signed' | 'rejected';
  search?: string;
}

export const createContract = async (
  founderId: string,
  skillerId: string,
  startupId: string,
  templateType: string,
  terms: ITerms,
) => {
  const founder = await User.findById(founderId);
  if (!founder || founder.role !== 'founder') {
    throw new ErrorHandler('Only founders can create contracts', 400);
  }
  const skiller = await User.findById(skillerId);
  if (!skiller) {
    throw new ErrorHandler('Skiller not found', 404);
  }

  const contract = new Contract({
    startupId,
    templateType,
    terms: terms,
    founder: founderId,
    skiller: skillerId,
    status: 'pending',
  });

  await contract.save();
  return contract;
};

export const signContract = async (contractId: string, userId: string) => {
  const contract = (await Contract.findById(contractId).populate([
    {
      path: 'founder',
      select: 'fullName role _id email', // Only fetch these fields
    },
    {
      path: 'skiller',
      select: 'fullName role _id email', // Only fetch these fields
    },
    {
      path: 'startupId',
      select: 'title _id', // Only fetch these fields
    },
  ])) as unknown as HydratedDocument<PopulatedContract>;
  if (!contract) throw new ErrorHandler('Contract not found', 404);

  const isFounder = contract.founder._id.toString() === userId;
  const isSkiller = contract.skiller._id.toString() === userId;

  if (!isFounder && !isSkiller) {
    throw new ErrorHandler('Unauthorized to sign this contract', 400);
  }

  if (isFounder) contract.founderSignedAt = new Date();
  if (isSkiller) contract.skillerSignedAt = new Date();

  if (contract.founderSignedAt && contract.skillerSignedAt) {
    contract.status = 'signed';
  }

  const updated = await contract.save();

  return updated;
};

export const getsContracts = async ({
  userId,
  role,
  status,
  search = '',
}: FetchContractsOptions) => {
  const query: FilterQuery<IContract> = {};
  // Role-based filtering
  if (role === 'founder') {
    query.founder = userId;
  } else {
    query.skiller = userId;
  }
  // Status filter
  if (status) {
    query.status = status;
  }

  // Search functionality (case-insensitive)
  if (search) {
    query.$or = [
      { 'startupId.title': { $regex: search, $options: 'i' } },
      { 'founder.fullName': { $regex: search, $options: 'i' } },
      { 'skiller.fullName': { $regex: search, $options: 'i' } },
    ] as FilterQuery<IContract>['$or'];
  }

  const contracts = await Contract.find(query)
    .populate([
      {
        path: 'founder',
        select: 'fullName email role',
      },
      {
        path: 'skiller',
        select: 'fullName email role',
      },
      {
        path: 'startupId',
        select: 'title description',
      },
    ])
    .lean()
    .exec();

  return contracts;
};

export const getContractById = async (contractId: string) => {
  const contract = await Contract.findById(contractId)
    .populate([
      {
        path: 'founder',
        select: 'fullName email role',
      },
      {
        path: 'skiller',
        select: 'fullName email role',
      },
      {
        path: 'startupId',
        select: 'title description',
      },
    ])
    .lean()
    .exec();

  if (!contract) {
    throw new ErrorHandler('Contract not found', 404);
  }

  return contract;
};
