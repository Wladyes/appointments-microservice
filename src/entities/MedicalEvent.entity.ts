import {
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

export enum AppointmentStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  CANCELLED = "CANCELLED",
  COMPLETED = "COMPLETED",
  NO_SHOW = "NO_SHOW",
}

export abstract class MedicalEvent {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 36 })
  patientId!: string;

  @Column({ type: "varchar", length: 36 })
  doctorId!: string;

  @Column({ type: "timestamp" })
  scheduledDate!: Date;

  @Column({ type: "int", default: 30 })
  durationMinutes!: number;

  @Column({
    type: "enum",
    enum: AppointmentStatus,
    default: AppointmentStatus.PENDING,
  })
  status!: AppointmentStatus;

  @Column({ type: "text", nullable: true })
  notes?: string;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  abstract getEventType(): string;

  canBeCancelled(): boolean {
    return this.status === AppointmentStatus.PENDING || 
           this.status === AppointmentStatus.CONFIRMED;
  }

  isPast(): boolean {
    return new Date(this.scheduledDate) < new Date();
  }
}
