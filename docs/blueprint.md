# **App Name**: VolcanoWatch

## Core Features:

- Volcanic Activity Detection: AI-powered image analysis tool: Uses YOLOv8 to detect and segment ash plumes, steam, lava, and other volcanic activity indicators from camera feeds and images. It incorporates reasoning about the history of the observation, provided by its tool access to historical observation
- Volcanic State Classification: Classifies the volcanic state (normal, precursor, anomalous activity, eruption) based on detected objects and their historical patterns using a classification model such as EfficientNetV2 combined with temporal analysis.
- Early Warning System: Alerting system that sends notifications via SMS/Email based on the classified volcanic state exceeding predefined thresholds.
- Real-Time Monitoring Dashboard: Interactive dashboard displaying real-time camera feeds, alerts, and visual representations of the volcanic state with a summary
- Alert Configuration: Configuration panel allowing users to set alert thresholds, customize notification preferences, and manage camera feeds.
- Manual Data Input: Ability to upload images and videos for analysis of volcanic activity to supplement automated data streams.

## Style Guidelines:

- Primary color: Saturated red (#E63946) evokes urgency and danger, reflecting the critical nature of volcanic alerts.
- Background color: Dark gray (#264653) provides contrast and highlights the alert status indicators.
- Accent color: Bright yellow (#F4A261) highlights important controls and call-to-action elements for user interaction.
- Font: 'Inter' (sans-serif) for a clean, modern, and easily readable interface for both headlines and body text.
- Use clear, simple icons to represent different volcanic activity types and alert levels. The icons should be consistent in style and easily recognizable.
- The layout should prioritize real-time camera feeds and alert indicators. Key controls should be easily accessible, and the dashboard should be responsive to different screen sizes.