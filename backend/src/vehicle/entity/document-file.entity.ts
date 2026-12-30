import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn, type Relation } from 'typeorm';
import { Document } from './document.entity.js';

@Entity('document_files')
@Unique(['documentId', 'pageOrder'], { deferrable: 'INITIALLY DEFERRED' })
export class DocumentFile {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'uuid' }) documentId!: string;

  @ManyToOne(() => Document, (d) => d.files, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'documentId' })
  document!: Relation<Document>;

  @Column() pageOrder!: number;
  @Column() filepath!: string;
  @Column() filename!: string;
  @Column() mimetype!: string;
  @Column() size!: number;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}