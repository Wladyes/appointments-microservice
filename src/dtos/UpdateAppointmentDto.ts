import { IsString, IsOptional, IsDateString, IsNumber, IsEnum } from "class-validator";
import { AppointmentStatus } from "../entities/MedicalEvent.entity";

export class UpdateAppointmentDto {
  @IsDateString()
  @IsOptional()
  scheduledDate?: string;

  @IsNumber()
  @IsOptional()
  durationMinutes?: number;

  @IsEnum(AppointmentStatus)
  @IsOptional()
  status?: AppointmentStatus;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsString()
  @IsOptional()
  reason?: string;
}
