import { Column, CreateDateColumn, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, type Relation } from 'typeorm';
import { User } from './user.entity.js';

export abstract class SyncableEntity {
  @PrimaryGeneratedColumn('uuid') 
  id!: string;

  @Column({ type: 'uuid' }) 
  userId!: string;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: Relation<User>;

  @Column({ default: 1 }) 
  version!: number;

  @Column({ default: 0 }) 
  seq!: number;

  @Column({ type: 'uuid', nullable: true }) 
  lastOpId!: string | null;

  @Column({ type: 'timestamptz', nullable: true }) 
  deletedAt!: Date | null;

  @CreateDateColumn() 
  createdAt!: Date;

  @UpdateDateColumn() 
  updatedAt!: Date;
}