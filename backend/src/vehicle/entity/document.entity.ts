import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, type Relation } from 'typeorm';
import { SyncableEntity } from './syncable.entity.js';
import { Vehicle } from './vehicle.entity.js';
import { Agency } from './agency.entity.js';
import { DocumentFile } from './document-file.entity.js';
import { DocumentType } from '../enum/enums.js';

@Entity('documents')
@Index(['userId', 'seq'])
export class Document extends SyncableEntity {
  @Column({ type: 'enum', enum: DocumentType }) type!: DocumentType;

  @Column({ type: 'uuid', nullable: true }) vehicleId!: string | null;

  @ManyToOne(() => Vehicle, (v) => v.documents, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vehicleId' })
  vehicle!: Relation<Vehicle> | null;

  @Column({ type: 'uuid', nullable: true }) agencyId!: string | null;

  @ManyToOne(() => Agency, (a) => a.documents, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'agencyId' })
  agency!: Relation<Agency> | null;

  @Column({ type: 'varchar', nullable: true }) issuer!: string | null;
  @Column({ type: 'varchar', nullable: true }) title!: string | null;
  @Column({ type: 'date', nullable: true }) validFrom!: string | null;
  @Column({ type: 'date' }) validUntil!: string;
  @Column({ default: true }) remindersEnabled!: boolean;
  @Column('int', { array: true, default: '{30,14,7,1}' }) remindDays!: number[];
  @Column({ type: 'timestamptz', nullable: true }) acknowledgedAt!: Date | null;
  @Column({ type: 'text', nullable: true }) notes!: string | null;

  @OneToMany(() => DocumentFile, (f) => f.document)
  files!: DocumentFile[];
}