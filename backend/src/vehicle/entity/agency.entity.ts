import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Document } from './document.entity.js';
import { AgencyType } from '../enum/enums.js';

@Entity('agencies')
export class Agency {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'enum', enum: AgencyType }) type!: AgencyType;
  @Column() name!: string;
  @Column() city!: string;
  @Column({ type: 'varchar', nullable: true }) address!: string | null;
  @Column({ type: 'varchar', nullable: true }) phone!: string | null;
  @Column({ type: 'varchar', nullable: true }) email!: string | null;
  @Column({ type: 'varchar', nullable: true }) url!: string | null;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;

  @OneToMany(() => Document, (d) => d.agency)
  documents!: Document[];
}