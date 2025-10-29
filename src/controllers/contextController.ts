import { Request, Response } from 'express';

export const getContextForTask = async (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not implemented' });
};

export const getRelatedEntities = async (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not implemented' });
};

export const getKnowledgeGraph = async (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not implemented' });
};
