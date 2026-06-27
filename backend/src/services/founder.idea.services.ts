/** @format */

import config from '../config/config';
import { CreateIdeaRequest } from '../types/ideaTypes';
import ErrorHandler from '../utils/errorHandler';
import path from 'path';
import Idea from '../models/Idea';
import {
  deleteImageFromCloudinary,
  uploadFile,
} from '../utils/cloudinaryFileHandler';

export const createStartupIdea = async (data: CreateIdeaRequest) => {
  if (!data.pitchDeck) {
    throw new ErrorHandler('Pitch deck file is required', 400);
  }

  const validExtensions = ['.pdf', '.ppt', '.pptx'];
  const fileExtension = path.extname(data.pitchDeck.originalname).toLowerCase();

  if (!validExtensions.includes(fileExtension)) {
    throw new ErrorHandler(
      'Invalid file type. Only PDF, PPT, and PPTX files are allowed',
      400,
    );
  }

  const filePath = `${config.CLOUDINARY_IMAGES_FOLDER_NAME}/${data.founderId}/pichdeck`;

  // Upload file to cloud storage
  const { public_id, url } = await uploadFile(data.pitchDeck, filePath);

  const newIdea = await Idea.create({
    founder: data.founderId,
    title: data.title,
    tagline: data.tagline,
    industry: data.industry,
    requiredSkills: data.requiredSkills,
    targetMarket: data.targetMarket,
    stage: data.stage,
    fundingRequired: data.fundingRequired,
    equityOffered: data.equityOffered,
    website: data.website,
    timeline: data.timeline,
    pitchDeck: {
      key: public_id,
      url: url,
    },
    description: data.description,
    competitiveAdvantage: data.competitiveAdvantage,
    collaborationTerms: data.collaborationTerms,
  });
  return newIdea;
};

export const deleteStartupIdea = async (id: string) => {
  const startupIdea = await Idea.findById(id);
  if (!startupIdea) {
    throw new ErrorHandler(`No Idea found with startup idea id: ${id} `, 404);
  }
  if (startupIdea?.pitchDeck != null && startupIdea?.pitchDeck.key != null) {
    await deleteImageFromCloudinary(startupIdea.pitchDeck?.key);
  }
  await Idea.findByIdAndDelete(id);
};

export const getFounderStartups = async (
  userId: string,
  searchTerm: string | undefined,
  industries: string | undefined,
  stages: string | undefined,
) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filter: any = { founder: userId };
  const onCondition = [];

  if (searchTerm) {
    onCondition.push(
      { title: { $regex: searchTerm, $options: 'i' } },
      { description: { $regex: searchTerm, $options: 'i' } },
      { collaborationTerms: { $regex: searchTerm, $options: 'i' } },
      { competitiveAdvantage: { $regex: searchTerm, $options: 'i' } },
    );
  }

  if (stages) {
    onCondition.push({ stage: { $regex: stages, $options: 'i' } });
  }

  if (industries) {
    onCondition.push({ industry: { $regex: industries, $options: 'i' } });
  }

  if (onCondition.length) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    filter.$or = onCondition;
  }

  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  return await Idea.find(filter);
};

export const getFounderStartupById = async (id: string) => {
  const startupIdea = await Idea.findById(id);

  if (!startupIdea) {
    throw new ErrorHandler(`No Idea found with startup idea id: ${id} `, 404);
  }

  return startupIdea;
};
