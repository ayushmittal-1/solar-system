export enum NodeLabel {
  USER = 'User',
  TASK = 'Task',
  MEETING = 'Meeting',
  DOCUMENT = 'Document',
  MESSAGE = 'Message',
  INTEGRATION = 'Integration',
  ORGANIZATION = 'Organization',
  TEAM = 'Team',
  PROJECT = 'Project',
}

export enum RelationshipType {
  ASSIGNED_TO = 'ASSIGNED_TO',
  CREATED_BY = 'CREATED_BY',
  PARTICIPATES_IN = 'PARTICIPATES_IN',
  ORGANIZES = 'ORGANIZES',
  RELATES_TO = 'RELATES_TO',
  DEPENDS_ON = 'DEPENDS_ON',
  MENTIONS = 'MENTIONS',
  ATTACHED_TO = 'ATTACHED_TO',
  PART_OF = 'PART_OF',
  MEMBER_OF = 'MEMBER_OF',
  WORKED_ON = 'WORKED_ON',
  DISCUSSED_IN = 'DISCUSSED_IN',
}

export interface Neo4jNode {
  id: string;
  label: NodeLabel;
  properties: Record<string, any>;
}

export interface Neo4jRelationship {
  fromId: string;
  toId: string;
  type: RelationshipType;
  properties?: Record<string, any>;
}

export const Neo4jConstraints = [
  `CREATE CONSTRAINT user_id IF NOT EXISTS FOR (u:User) REQUIRE u.id IS UNIQUE`,
  `CREATE CONSTRAINT task_id IF NOT EXISTS FOR (t:Task) REQUIRE t.id IS UNIQUE`,
  `CREATE CONSTRAINT meeting_id IF NOT EXISTS FOR (m:Meeting) REQUIRE m.id IS UNIQUE`,
  `CREATE CONSTRAINT document_id IF NOT EXISTS FOR (d:Document) REQUIRE d.id IS UNIQUE`,
  `CREATE CONSTRAINT message_id IF NOT EXISTS FOR (msg:Message) REQUIRE msg.id IS UNIQUE`,
  `CREATE CONSTRAINT integration_id IF NOT EXISTS FOR (i:Integration) REQUIRE i.id IS UNIQUE`,
];

export const Neo4jIndexes = [
  `CREATE INDEX user_email IF NOT EXISTS FOR (u:User) ON (u.email)`,
  `CREATE INDEX task_status IF NOT EXISTS FOR (t:Task) ON (t.status)`,
  `CREATE INDEX task_created_at IF NOT EXISTS FOR (t:Task) ON (t.createdAt)`,
  `CREATE INDEX meeting_start_time IF NOT EXISTS FOR (m:Meeting) ON (m.startTime)`,
  `CREATE INDEX document_type IF NOT EXISTS FOR (d:Document) ON (d.type)`,
];
