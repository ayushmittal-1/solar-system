import { Neo4jNodeService } from './nodeService';
import { NodeLabel, RelationshipType } from './schema';
import { AppDataSource } from '../../config/database';
import { User } from '../../entities/User';
import { Task } from '../../entities/Task';
import { Meeting } from '../../entities/Meeting';
import { Document } from '../../entities/Document';
import { Message } from '../../entities/Message';
import { Integration } from '../../entities/Integration';

export class Neo4jSyncService {
  private nodeService: Neo4jNodeService;

  constructor() {
    this.nodeService = new Neo4jNodeService();
  }

  async syncUserToNeo4j(userId: string): Promise<void> {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { id: userId } });

    if (!user) return;

    await this.nodeService.createNode({
      id: user.id,
      label: NodeLabel.USER,
      properties: {
        email: user.email,
        name: user.name,
        department: user.department,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
      },
    });
  }

  async syncTaskToNeo4j(taskId: string): Promise<void> {
    const taskRepo = AppDataSource.getRepository(Task);
    const task = await taskRepo.findOne({
      where: { id: taskId },
      relations: ['assignedTo']
    });

    if (!task) return;

    await this.nodeService.createNode({
      id: task.id,
      label: NodeLabel.TASK,
      properties: {
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        createdAt: task.createdAt.toISOString(),
      },
    });

    if (task.assignedTo) {
      await this.nodeService.createRelationship({
        fromId: task.id,
        toId: task.assignedTo.id,
        type: RelationshipType.ASSIGNED_TO,
      });
    }
  }

  async syncMeetingToNeo4j(meetingId: string): Promise<void> {
    const meetingRepo = AppDataSource.getRepository(Meeting);
    const meeting = await meetingRepo.findOne({
      where: { id: meetingId },
      relations: ['organizer']
    });

    if (!meeting) return;

    await this.nodeService.createNode({
      id: meeting.id,
      label: NodeLabel.MEETING,
      properties: {
        title: meeting.title,
        description: meeting.description,
        startTime: meeting.startTime.toISOString(),
        endTime: meeting.endTime.toISOString(),
        createdAt: meeting.createdAt.toISOString(),
      },
    });

    if (meeting.organizer) {
      await this.nodeService.createRelationship({
        fromId: meeting.organizer.id,
        toId: meeting.id,
        type: RelationshipType.ORGANIZES,
      });
    }

    if (meeting.participants && meeting.participants.length > 0) {
      for (const participantId of meeting.participants) {
        await this.nodeService.createRelationship({
          fromId: participantId,
          toId: meeting.id,
          type: RelationshipType.PARTICIPATES_IN,
        });
      }
    }
  }

  async syncDocumentToNeo4j(documentId: string): Promise<void> {
    const docRepo = AppDataSource.getRepository(Document);
    const document = await docRepo.findOne({
      where: { id: documentId },
      relations: ['task']
    });

    if (!document) return;

    await this.nodeService.createNode({
      id: document.id,
      label: NodeLabel.DOCUMENT,
      properties: {
        title: document.title,
        type: document.type,
        url: document.url,
        createdAt: document.createdAt.toISOString(),
      },
    });

    if (document.task) {
      await this.nodeService.createRelationship({
        fromId: document.id,
        toId: document.task.id,
        type: RelationshipType.ATTACHED_TO,
      });
    }
  }

  async syncAllData(): Promise<void> {
    console.log('Starting full Neo4j sync...');
  }
}

export const neo4jSyncService = new Neo4jSyncService();
