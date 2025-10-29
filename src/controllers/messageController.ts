import { Request, Response } from 'express';

export const getMessages = async (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not implemented' });
};

export const getMessageById = async (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not implemented' });
};

export const createMessage = async (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not implemented' });
};

export const deleteMessage = async (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not implemented' });
};
