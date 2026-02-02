import { Request, Response } from "express";
import { AppointmentService } from "../services/AppointmentService";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { CreateAppointmentDto } from "../dtos/CreateAppointmentDto";
import { UpdateAppointmentDto } from "../dtos/UpdateAppointmentDto";
import { AppointmentStatus } from "../entities/MedicalEvent.entity";

export class AppointmentController {
  private appointmentService: AppointmentService;

  constructor() {
    this.appointmentService = new AppointmentService();
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const dto = plainToClass(CreateAppointmentDto, req.body);
      const errors = await validate(dto);

      if (errors.length > 0) {
        res.status(400).json({ message: "Validation failed", errors });
        return;
      }

      const appointment = await this.appointmentService.createAppointment(dto);
      res.status(201).json(appointment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const appointment = await this.appointmentService.getAppointmentById(id);
      res.status(200).json(appointment);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const appointments = await this.appointmentService.getAllAppointments();
      res.status(200).json(appointments);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getByPatient(req: Request, res: Response): Promise<void> {
    try {
      const patientId = req.params.patientId as string;
      const appointments = await this.appointmentService.getAppointmentsByPatient(patientId);
      res.status(200).json(appointments);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getByDoctor(req: Request, res: Response): Promise<void> {
    try {
      const doctorId = req.params.doctorId as string;
      const appointments = await this.appointmentService.getAppointmentsByDoctor(doctorId);
      res.status(200).json(appointments);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getByStatus(req: Request, res: Response): Promise<void> {
    try {
      const status = req.params.status as AppointmentStatus;
      const appointments = await this.appointmentService.getAppointmentsByStatus(status);
      res.status(200).json(appointments);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const dto = plainToClass(UpdateAppointmentDto, req.body);
      const appointment = await this.appointmentService.updateAppointment(id, dto);
      res.status(200).json(appointment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async confirm(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const appointment = await this.appointmentService.confirmAppointment(id);
      res.status(200).json(appointment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async cancel(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const appointment = await this.appointmentService.cancelAppointment(id);
      res.status(200).json(appointment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async complete(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const appointment = await this.appointmentService.completeAppointment(id);
      res.status(200).json(appointment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
