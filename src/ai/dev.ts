import { config } from 'dotenv';
config();

import '@/ai/flows/classify-volcanic-state.ts';
import '@/ai/flows/detect-volcanic-activity.ts';
import '@/ai/flows/summarize-dashboard.ts';