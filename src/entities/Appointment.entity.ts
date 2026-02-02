import { Entity, Column } from "typeorm";
import { MedicalEvent } from "./MedicalEvent.entity";

@Entity("appointments")
export class Appointment extends MedicalEvent {
  @Column({ type: "varchar", length: 100, nullable: true })
  specialty?: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  reason?: string;

  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
  consultationFee?: number;

  @Column({ type: "timestamp", nullable: true })
  confirmedAt?: Date;

  @Column({ type: "timestamp", nullable: true })
  completedAt?: Date;

  getEventType(): string {
    return "Medical Appointment";
  }

  getFormattedInfo(): string {
    return `${this.getEventType()} - ${this.reason || 'General consultation'}`;
  }

  isWithinNextHours(hours: number): boolean {
    const hoursInMs = hours * 60 * 60 * 1000;
    const scheduledTime = new Date(this.scheduledDate).getTime();
    const currentTime = new Date().getTime();
    return scheduledTime - currentTime <= hoursInMs && scheduledTime > currentTime;
  }
}
