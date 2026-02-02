import { Router } from "express";
import { AppointmentController } from "../controllers/AppointmentController";

const router = Router();
const appointmentController = new AppointmentController();

/**
 * @swagger
 * /appointments:
 *   post:
 *     summary: Crear nueva cita médica
 *     tags: [Appointments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patientId
 *               - doctorId
 *               - scheduledDate
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: "effc4838-2d09-47ab-9632-dbcfc190e1e7"
 *               doctorId:
 *                 type: string
 *                 example: "e7cf668b-d698-4bbb-ad1f-408201637613"
 *               scheduledDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-02-10T10:00:00Z"
 *               durationMinutes:
 *                 type: integer
 *                 example: 30
 *               specialty:
 *                 type: string
 *                 example: "Cardiología"
 *               reason:
 *                 type: string
 *                 example: "Chequeo anual"
 *               consultationFee:
 *                 type: number
 *                 example: 50.00
 *               notes:
 *                 type: string
 *                 example: "Primera consulta"
 *     responses:
 *       201:
 *         description: Cita creada exitosamente
 *       400:
 *         description: Error de validación
 */
router.post("/", (req, res) => appointmentController.create(req, res));

/**
 * @swagger
 * /appointments:
 *   get:
 *     summary: Listar todas las citas
 *     tags: [Appointments]
 *     responses:
 *       200:
 *         description: Lista de citas
 */
router.get("/", (req, res) => appointmentController.getAll(req, res));

/**
 * @swagger
 * /appointments/{id}:
 *   get:
 *     summary: Obtener cita por ID
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita encontrada
 *       404:
 *         description: Cita no encontrada
 */
router.get("/:id", (req, res) => appointmentController.getById(req, res));

/**
 * @swagger
 * /appointments/patient/{patientId}:
 *   get:
 *     summary: Obtener citas de un paciente
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de citas del paciente
 */
router.get("/patient/:patientId", (req, res) => appointmentController.getByPatient(req, res));

/**
 * @swagger
 * /appointments/doctor/{doctorId}:
 *   get:
 *     summary: Obtener citas de un doctor
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de citas del doctor
 */
router.get("/doctor/:doctorId", (req, res) => appointmentController.getByDoctor(req, res));

/**
 * @swagger
 * /appointments/status/{status}:
 *   get:
 *     summary: Filtrar citas por estado
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [PENDING, CONFIRMED, CANCELLED, COMPLETED, NO_SHOW]
 *     responses:
 *       200:
 *         description: Lista de citas filtradas
 */
router.get("/status/:status", (req, res) => appointmentController.getByStatus(req, res));

/**
 * @swagger
 * /appointments/{id}:
 *   patch:
 *     summary: Actualizar cita
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               scheduledDate:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cita actualizada
 */
router.patch("/:id", (req, res) => appointmentController.update(req, res));

/**
 * @swagger
 * /appointments/{id}/confirm:
 *   patch:
 *     summary: Confirmar cita
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita confirmada
 */
router.patch("/:id/confirm", (req, res) => appointmentController.confirm(req, res));

/**
 * @swagger
 * /appointments/{id}/cancel:
 *   patch:
 *     summary: Cancelar cita
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita cancelada
 */
router.patch("/:id/cancel", (req, res) => appointmentController.cancel(req, res));

/**
 * @swagger
 * /appointments/{id}/complete:
 *   patch:
 *     summary: Marcar cita como completada
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita completada
 */
router.patch("/:id/complete", (req, res) => appointmentController.complete(req, res));

export default router;
