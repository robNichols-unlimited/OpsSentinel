import { Router } from "express";
import { LogsController } from "../controllers/logs.controller";

const router = Router();
const logsController = new LogsController();

router.post('/', (req, res) => {
  logsController.receiveLog(req, res);
});

export default router;