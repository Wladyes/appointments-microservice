import { AppDataSource } from "../config/database";
import { Appointment } from "../entities/Appointment.entity";
import { AppointmentStatus } from "../entities/MedicalEvent.entity";

export class AppointmentRepository {
  private repository = AppDataSource.getRepository(Appointment);

  async create(data: Partial<Appointment>): Promise<Appointment> {
    const appointment = this.repository.create(data);
    return await this.repository.save(appointment);
  }

  async findById(id: string): Promise<Appointment | null> {
    return await this.repository.findOne({ where: { id, isActive: true } });
  }

  async findAll(): Promise<Appointment[]> {
    return await this.repository.find({ 
      where: { isActive: true },
      order: { scheduledDate: "DESC" }
    });
  }

  async findByPatient(patientId: string): Promise<Appointment[]> {
    return await this.repository.find({
      where: { patientId, isActive: true },
      order: { scheduledDate: "DESC" }
    });
  }

  async findByDoctor(doctorId: string): Promise<Appointment[]> {
    return await this.repository.find({
      where: { doctorId, isActive: true },
      order: { scheduledDate: "ASC" }
    });
  }

  async findByStatus(status: AppointmentStatus): Promise<Appointment[]> {
    return await this.repository.find({
      where: { status, isActive: true },
      order: { scheduledDate: "ASC" }
    });
  }

  async update(id: string, data: Partial<Appointment>): Promise<Appointment> {
    await this.repository.update(id, data);
    const updated = await this.findById(id);
    if (!updated) throw new Error("Appointment not found after update");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    await this.repository.update(id, { isActive: false });
  }
}
