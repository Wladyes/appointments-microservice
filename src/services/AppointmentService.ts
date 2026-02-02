import { AppointmentRepository } from "../repositories/AppointmentRepository";
import { CreateAppointmentDto } from "../dtos/CreateAppointmentDto";
import { UpdateAppointmentDto } from "../dtos/UpdateAppointmentDto";
import { Appointment } from "../entities/Appointment.entity";
import { AppointmentStatus } from "../entities/MedicalEvent.entity";
import { UsersServiceClient } from "../clients/UsersServiceClient";

export class AppointmentService {
  private appointmentRepository: AppointmentRepository;
  private usersClient: UsersServiceClient;

  constructor() {
    this.appointmentRepository = new AppointmentRepository();
    this.usersClient = new UsersServiceClient();
  }

  async createAppointment(dto: CreateAppointmentDto): Promise<Appointment> {
    const scheduledDate = new Date(dto.scheduledDate);
    if (scheduledDate < new Date()) {
      throw new Error("Cannot schedule appointment in the past");
    }

    try {
      await this.usersClient.validatePatient(dto.patientId);
    } catch (error: any) {
      throw new Error(`Patient validation failed: ${error.message}`);
    }

    try {
      await this.usersClient.validateDoctor(dto.doctorId);
    } catch (error: any) {
      throw new Error(`Doctor validation failed: ${error.message}`);
    }

    const appointmentData = {
      ...dto,
      scheduledDate,
      status: AppointmentStatus.PENDING,
    };

    return await this.appointmentRepository.create(appointmentData);
  }

  async getAppointmentById(id: string): Promise<Appointment> {
    const appointment = await this.appointmentRepository.findById(id);
    if (!appointment) {
      throw new Error(`Appointment with ID ${id} not found`);
    }
    return appointment;
  }

  async getAllAppointments(): Promise<Appointment[]> {
    return await this.appointmentRepository.findAll();
  }

  async getAppointmentsByPatient(patientId: string): Promise<Appointment[]> {
    return await this.appointmentRepository.findByPatient(patientId);
  }

  async getAppointmentsByDoctor(doctorId: string): Promise<Appointment[]> {
    return await this.appointmentRepository.findByDoctor(doctorId);
  }

  async getAppointmentsByStatus(status: AppointmentStatus): Promise<Appointment[]> {
    return await this.appointmentRepository.findByStatus(status);
  }

  async updateAppointment(id: string, dto: UpdateAppointmentDto): Promise<Appointment> {
    const appointment = await this.getAppointmentById(id);

    if (dto.scheduledDate) {
      const newDate = new Date(dto.scheduledDate);
      if (newDate < new Date()) {
        throw new Error("Cannot reschedule to a past date");
      }
    }

    if (dto.status) {
      if (appointment.status === AppointmentStatus.COMPLETED) {
        throw new Error("Cannot modify completed appointment");
      }
      if (appointment.status === AppointmentStatus.CANCELLED) {
        throw new Error("Cannot modify cancelled appointment");
      }
    }

    const updateData: any = { ...dto };
    if (dto.scheduledDate) {
      updateData.scheduledDate = new Date(dto.scheduledDate);
    }

    return await this.appointmentRepository.update(id, updateData);
  }

  async confirmAppointment(id: string): Promise<Appointment> {
    const appointment = await this.getAppointmentById(id);
    
    if (appointment.status !== AppointmentStatus.PENDING) {
      throw new Error("Only pending appointments can be confirmed");
    }

    return await this.appointmentRepository.update(id, {
      status: AppointmentStatus.CONFIRMED,
      confirmedAt: new Date(),
    });
  }

  async cancelAppointment(id: string): Promise<Appointment> {
    const appointment = await this.getAppointmentById(id);

    if (!appointment.canBeCancelled()) {
      throw new Error("This appointment cannot be cancelled");
    }

    return await this.appointmentRepository.update(id, {
      status: AppointmentStatus.CANCELLED,
    });
  }

  async completeAppointment(id: string): Promise<Appointment> {
    const appointment = await this.getAppointmentById(id);

    if (appointment.status !== AppointmentStatus.CONFIRMED) {
      throw new Error("Only confirmed appointments can be completed");
    }

    return await this.appointmentRepository.update(id, {
      status: AppointmentStatus.COMPLETED,
      completedAt: new Date(),
    });
  }
}
