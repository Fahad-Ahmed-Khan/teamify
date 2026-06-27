/** @format */

import { Request, Response } from 'express';
import { ITerms } from '../models/Contract';
import {
  createContract,
  getsContracts,
  signContract,
} from '../services/contract.services';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';

export const handleCreateContract = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { skillerId, startupId, templateType, terms } = req.body as {
      skillerId: string;
      startupId: string;
      templateType: string;
      terms: ITerms;
    };

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const contractData = await createContract(
      user?.id,
      skillerId,
      startupId,
      templateType,
      terms,
    );

    res.status(200).json({
      data: contractData,
      message: 'Contract is created successfully',
    });
  },
);

export const handleSignedContract = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { contractId } = req.params;

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }
    if (!contractId) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const contractData = await signContract(contractId, user.id);

    res.status(200).json({
      data: contractData,
      message: 'Contract is signed successfully',
    });
  },
);

export const handleGetAllContracts = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { status, search = '' } = req.query as {
      status?: 'pending' | 'signed' | 'rejected';
      search: string;
    };
    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const id = user.id;

    const result = await getsContracts({
      userId: id,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      role: user.role,
      status,
      search,
    });

    res.status(200).json({ data: result });
  },
);
