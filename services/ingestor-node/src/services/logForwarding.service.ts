import { LogUpload } from "../models/log-upload.model";

export class LogForwardingService {
  async receiveLog(log: LogUpload): Promise<void> {
    console.log('Received Log: ');
    console.log(log);
  }
}