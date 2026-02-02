import axios from "axios";

export interface UserValidationResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isActive: boolean;
}

export class UsersServiceClient {
  private client: ReturnType<typeof axios.create>;
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.USERS_SERVICE_URL || "http://localhost:3000";
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 5000,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async validatePatient(patientId: string): Promise<UserValidationResponse> {
    try {
      const response = await this.client.get<UserValidationResponse>(
        `/patients/${patientId}`
      );
      
      if (!response.data.isActive) {
        throw new Error(`Patient with ID ${patientId} is not active`);
      }

      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new Error(`Patient with ID ${patientId} not found`);
      }
      if (error.code === "ECONNREFUSED") {
        throw new Error("Users service is unavailable");
      }
      throw new Error(`Error validating patient: ${error.message}`);
    }
  }

  async validateDoctor(doctorId: string): Promise<UserValidationResponse> {
    try {
      const response = await this.client.get<UserValidationResponse>(
        `/doctors/${doctorId}`
      );

      if (!response.data.isActive) {
        throw new Error(`Doctor with ID ${doctorId} is not active`);
      }

      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new Error(`Doctor with ID ${doctorId} not found`);
      }
      if (error.code === "ECONNREFUSED") {
        throw new Error("Users service is unavailable");
      }
      throw new Error(`Error validating doctor: ${error.message}`);
    }
  }
}
