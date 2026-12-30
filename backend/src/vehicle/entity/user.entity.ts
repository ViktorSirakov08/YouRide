import { 
    Column, 
    CreateDateColumn, 
    Entity, 
    PrimaryGeneratedColumn, 
    UpdateDateColumn 
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') 
  id!: string;

  @Column({ unique: true }) 
  email!: string;

  @Column({ type: 'varchar', nullable: true, select: false }) 
  passwordHash!: string | null;

  @Column({ type: 'varchar', nullable: true, unique: true }) 
  googleId!: string | null;

  @Column({ type: 'varchar', nullable: true, unique: true }) 
  appleId!: string | null;

  @Column({ type: 'varchar', nullable: true }) 
  name!: string | null;

  @Column({ type: 'varchar', nullable: true }) 
  phone!: string | null;

  @Column({ type: 'timestamptz' }) 
  consentAt!: Date;

  @Column({ default: 0 }) 
  syncSeq!: number;

  @CreateDateColumn() 
  createdAt!: Date;

  @UpdateDateColumn() 
  updatedAt!: Date;
}