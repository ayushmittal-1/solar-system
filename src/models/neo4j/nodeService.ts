import { Session } from 'neo4j-driver';
import { getNeo4jDriver } from '../../config/neo4j';
import { Neo4jNode, Neo4jRelationship, NodeLabel, RelationshipType } from './schema';

export class Neo4jNodeService {
  private getSession(): Session {
    const driver = getNeo4jDriver();
    return driver.session();
  }

  async createNode(node: Neo4jNode): Promise<void> {
    const session = this.getSession();
    try {
      await session.run(
        `CREATE (n:${node.label} $properties)`,
        { properties: { id: node.id, ...node.properties } }
      );
    } finally {
      await session.close();
    }
  }

  async updateNode(id: string, label: NodeLabel, properties: Record<string, any>): Promise<void> {
    const session = this.getSession();
    try {
      await session.run(
        `MATCH (n:${label} {id: $id}) SET n += $properties`,
        { id, properties }
      );
    } finally {
      await session.close();
    }
  }

  async deleteNode(id: string, label: NodeLabel): Promise<void> {
    const session = this.getSession();
    try {
      await session.run(
        `MATCH (n:${label} {id: $id}) DETACH DELETE n`,
        { id }
      );
    } finally {
      await session.close();
    }
  }

  async createRelationship(relationship: Neo4jRelationship): Promise<void> {
    const session = this.getSession();
    try {
      const query = relationship.properties
        ? `MATCH (a {id: $fromId}), (b {id: $toId})
           CREATE (a)-[r:${relationship.type} $properties]->(b)`
        : `MATCH (a {id: $fromId}), (b {id: $toId})
           CREATE (a)-[r:${relationship.type}]->(b)`;

      await session.run(query, {
        fromId: relationship.fromId,
        toId: relationship.toId,
        properties: relationship.properties || {},
      });
    } finally {
      await session.close();
    }
  }

  async deleteRelationship(fromId: string, toId: string, type: RelationshipType): Promise<void> {
    const session = this.getSession();
    try {
      await session.run(
        `MATCH (a {id: $fromId})-[r:${type}]->(b {id: $toId}) DELETE r`,
        { fromId, toId }
      );
    } finally {
      await session.close();
    }
  }

  async findNodeById(id: string, label: NodeLabel): Promise<any> {
    const session = this.getSession();
    try {
      const result = await session.run(
        `MATCH (n:${label} {id: $id}) RETURN n`,
        { id }
      );
      return result.records.length > 0 ? result.records[0].get('n').properties : null;
    } finally {
      await session.close();
    }
  }

  async findRelatedNodes(id: string, relationshipType?: RelationshipType, depth: number = 1): Promise<any[]> {
    const session = this.getSession();
    try {
      const relPattern = relationshipType ? `[r:${relationshipType}]` : '[r]';
      const query = `
        MATCH (n {id: $id})-${relPattern}*1..${depth}-(related)
        RETURN DISTINCT related
      `;

      const result = await session.run(query, { id });
      return result.records.map(record => record.get('related').properties);
    } finally {
      await session.close();
    }
  }
}

export const neo4jNodeService = new Neo4jNodeService();
