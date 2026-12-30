import { Column, Entity, Index, OneToMany } from 'typeorm';

import { SyncableEntity } from './syncable.entity.js';
import { Document } from './document.entity.js';
import { FuelType, VehicleType } from '../enum/enums.js';

@Entity('vehicles')
@Index(['userId', 'seq'])
export class Vehicle extends SyncableEntity {
  @Column({ type: 'enum', enum: VehicleType }) 
  type!: VehicleType;

  @Column() 
  make!: string;

  @Column() 
  model!: string;

  @Column() 
  year!: number;

  @Column() 
  licensePlate!: string;

  @Column({ type: 'enum', enum: FuelType }) 
  fuelType!: FuelType;

  @OneToMany(() => Document, (d) => d.vehicle)
  documents!: Document[];
}