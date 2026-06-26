import express from 'express';
import logRoutes from './routes/logs.routes';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use('/logs', logRoutes);

app.get('/', (req, res) => {
    res.send('AI Ops Sentinel - Node Ingestor');
});

app.listen(PORT, () => {
    console.log(`Node Ingestor listening on port ${PORT}`);
});