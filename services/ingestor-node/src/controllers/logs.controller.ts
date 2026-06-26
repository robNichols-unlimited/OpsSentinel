import { Request, Response } from 'express';
import { LogForwardingService } from '../services/logForwarding.service';

const logForwardingService = new LogForwardingService();

export class LogsController {
  async receiveLog(req: Request, res: Response): Promise<void> {
    await logForwardingService.receiveLog(req.body);

    res.status(200).json({
      status: 'received'
    });
  }
}