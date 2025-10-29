import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  senderId: string;

  @Column({ nullable: true })
  recipientId: string;

  @Column({ nullable: true })
  channelId: string;

  @Column('text')
  content: string;

  @Column({ default: 'text' })
  type: string;

  @Column('simple-json', { nullable: true })
  metadata: object;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
