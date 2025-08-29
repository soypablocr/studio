
import { config } from 'dotenv';
config();

import '@/ai/flows/classify-volcanic-state.ts';
import '@/ai/flows/send-test-alert.ts';
import '@/ai/flows/send-activity-alert.ts';
import '@/ai/flows/get-volcano-news.ts';
import '@/ai/flows/generate-report.ts';
import '@/ai/flows/analyze-volcano-image.ts';
import '@/ai/flows/chat-with-volcano-bot.ts';


