
export const translations = {
    es: {
        sidebar: {
            volcanicAlert: 'Alerta Volcánica',
            volcanoes: 'Panel Volcanes',
            avalanche: 'Alerta de Avalancha',
            manualAnalysis: 'Análisis Manual',
            reports: 'Reportes',
            glossary: 'Glosario',
            settings: 'Configuración',
            chatbot: 'Asistente IA',
        },
        chatbot: {
            title: "Asistente IA",
            description: "Chatea con un vulcanólogo experto para obtener información.",
            chat: {
                placeholder: "Pregúntame sobre la actividad volcánica...",
                initialMessage: "¡Hola! Soy Volcanic AI, tu asistente vulcanólogo. Puedo darte información sobre los volcanes que estamos monitoreando. ¿En qué puedo ayudarte?"
            }
        },
        reports: {
            title: "Generador de Reportes",
            description: "Crea y previsualiza reportes con la actividad volcánica de las últimas 24 horas, listos para imprimir o guardar como PDF.",
            generate: {
                title: "Generar Nuevo Reporte",
                description: "Escoge un volcán y haz clic en el botón para generar una vista previa del reporte.",
                selectVolcanoLabel: "Seleccionar Volcán",
                selectVolcanoPlaceholder: "Elige un volcán",
                allVolcanoes: "Todos los volcanes",
                alertTitle: "Nota sobre los Datos",
                alertDescription: "El reporte se generará utilizando los datos de actividad volcánica almacenados en tu navegador de las últimas 24 horas. Asegúrate de que el sistema de monitoreo automático haya estado funcionando para recopilar datos.",
                button: "Generar Reporte",
                downloadButton: "Descargar PDF",
                loadingButton: "Generando...",
            },
            preview: {
                title: "Reporte de Actividad Volcánica",
                generatedOn: "Generado el",
                focus: "Foco",
                summaryTitle: "1. Resumen Ejecutivo",
                recommendationsTitle: "2. Recomendaciones",
                dataTitle: "3. Datos Detallados de Actividad",
                volcanicActivityTitle: "4. Gráfico de Actividad Volcánica (Últimas 24h)",
                avalancheRiskTitle: "5. Gráfico de Riesgo de Avalancha (Última Semana)",
                state: "Estado Detectado",
                timestamp: "Fecha y Hora",
                explanation: "Explicación",
                footer: "Este reporte fue generado automáticamente por el sistema de monitoreo Volcano IA."
            },
            noDataToast: {
                title: "No Hay Datos Suficientes",
                description: "No se encontró actividad reciente en las últimas 24 horas para generar un reporte."
            },
            successToast: {
                title: "Reporte Generado",
                description: "La vista previa del reporte está lista. Ahora puedes imprimirlo."
            },
            errorToast: {
                title: "Error al Generar Reporte",
                description: "Ocurrió un error inesperado al crear el reporte."
            }
        },
        analysis: {
            title: 'Análisis Manual',
            description: 'Sube una imagen o proporciona una URL para un análisis completo de actividad volcánica y riesgo de avalancha.',
            imageSourceCard: {
                title: 'Fuente de la Imagen',
                description: 'Sube una imagen o introduce la URL de una imagen pública.',
                urlTab: 'URL',
                uploadTab: 'Subir',
                imageUrlLabel: 'URL de la Imagen',
                fileUploadLabel: 'Subir Archivo',
                preview: 'La vista previa de la imagen aparecerá aquí',
                analyzingButton: 'Analizando...',
                runAnalysisButton: 'Ejecutar Análisis',
            },
            resultsCard: {
                title: 'Resultados del Análisis',
                description: 'Detección y clasificación impulsada por IA.',
                errorTitle: 'Error',
                noResults: 'Los resultados se mostrarán aquí después del análisis.',
                volcanicActivityTitle: 'Análisis de Actividad Volcánica',
                avalancheRiskTitle: 'Análisis de Riesgo de Avalancha',
                detectedFeatures: 'Características Detectadas',
                ashPlume: 'Pluma de Ceniza',
                steamGas: 'Vapor/Gas',
                lavaGlow: 'Brillo de Lava',
                ballisticFragment: 'Fragmento Balístico',
                noSignificantFeatures: 'Sin características significativas',
                volcanicState: 'Estado Volcánico',
                riskLevel: 'Nivel de Riesgo',
                confidence: 'Confianza del Análisis',
                aiExplanation: 'Explicación de la IA',
            },
            volcanicStates: {
                normal: 'Normal',
                precursor: 'Precursor',
                anomalous_activity: 'Actividad Anómala',
                eruption: 'Erupción'
            },
            error: {
                noImage: "No se proporcionó ninguna imagen para el análisis.",
                analysisError: "Ocurrió un error durante el análisis. Por favor, inténtalo de nuevo."
            }
        },
        autoAnalysis: {
            title: 'Panel de Alerta Volcánica',
            description: 'Monitorización automática y global de todos los volcanes. Los datos se actualizan periódicamente.',
            analysisOf: 'Análisis de',
            noData: 'Sin datos',
            lastAnalysis: 'Último análisis',
            errorTitle: 'Error de Análisis',
            alertLevel: 'Nivel de Alerta',
            alertLevelDescription: 'Los datos automáticos aparecerán aquí.',
            ashPlume: 'Pluma de Ceniza',
            ashPlumeDetected: 'Detectada',
            ashPlumeNotDetected: 'No Detectada',
            basedOnImage: 'Basado en análisis de imagen',
            lavaGlow: 'Brillo de Lava',
            lavaGlowDetected: 'Detectado',
            lavaGlowNotDetected: 'No Detectado',
            detectedInCrater: 'Detectado en el cráter',
            volcanicActivityTrend: 'Tendencia de Actividad Volcánica',
            last24hours: 'Últimas 24 horas',
            aiExplanation: 'Explicación de la IA',
            noAnalysisData: 'Los datos del análisis aparecerán aquí.',
            analyzing: "Analizando",
            pause: 'Pausar',
            resume: 'Reanudar',
            next: 'Siguiente',
            volcanicStates: {
                normal: 'Normal',
                precursor: 'Precursor',
                anomalous_activity: 'Actividad Anómala',
                eruption: 'Erupción'
            },
        },
        avalancheWatch: {
            title: 'Alerta Temprana de Avalanchas',
            description: 'Monitorización automática y global para evaluar el riesgo de avalancha en todos los volcanes.',
            analysisOf: 'Análisis de',
            noData: 'Sin datos',
            lastAnalysis: 'Último análisis',
            errorTitle: 'Error de Análisis',
            riskLevel: 'Nivel de Riesgo',
            riskLevelDescription: 'Evaluación del peligro de avalancha.',
            analysisConfidence: 'Confianza del Análisis',
            analysisConfidenceDescription: 'Confianza de la IA en la evaluación',
            pause: 'Pausar',
            resume: 'Reanudar',
            next: 'Siguiente',
        },
        glossary: {
            title: 'Glosario de Términos',
            description: 'Entiende el significado de cada nivel de alerta y los parámetros de monitoreo.',
            volcanicAlertLevels: {
                title: 'Niveles de Alerta Volcánica',
                description: 'Estos son los estados que el sistema de IA utiliza para clasificar la actividad de un volcán.',
                normal: { title: 'Normal', description: 'El volcán está en su estado base, no eruptivo. La sismicidad, la deformación y las emisiones de gases están en niveles de fondo.'},
                precursor: { title: 'Precursor', description: 'Se detectan señales tempranas que podrían indicar una posible reactivación. Esto puede incluir un aumento de la sismicidad, cambios en las emisiones de gases o una ligera deformación del terreno. No implica una erupción inminente, pero requiere un monitoreo intensificado.'},
                anomalous: { title: 'Actividad Anómala', description: 'El volcán muestra una actividad por encima de sus niveles de fondo, con anomalías claras y sostenidas. Se detectan fenómenos como enjambres sísmicos, emisiones de ceniza esporádicas o cambios significativos en los gases. El riesgo de erupción es mayor que en el estado precursor.'},
                eruption: { title: 'Erupción', description: 'El volcán está en proceso eruptivo. Hay una expulsión activa de material volcánico, que puede incluir lava, cenizas, flujos piroclásticos o gases a alta presión. Representa un peligro inmediato para las zonas cercanas.'}
            },
            avalancheRiskLevels: {
                title: 'Niveles de Riesgo de Avalancha',
                description: 'Estos son los niveles utilizados para clasificar el riesgo de avalancha en laderas volcánicas.',
                low: { title: 'Bajo', description: 'Condiciones generalmente seguras. La nieve es estable y es poco probable que se produzcan avalanchas, excepto en zonas muy aisladas y con terreno extremo.'},
                moderate: { title: 'Moderado', description: 'Existe una mayor inestabilidad en laderas específicas, especialmente en terreno empinado. Las avalanchas naturales son poco probables, pero las provocadas por humanos son posibles. Se requiere precaución.'},
                considerable: { title: 'Considerable', description: 'Existe una inestabilidad peligrosa en muchas laderas. Las avalanchas naturales son posibles y las provocadas por humanos son probables. Se desaconseja viajar por zonas de avalanchas.'},
                high: { title: 'Alto', description: 'Inestabilidad muy peligrosa y generalizada. Las avalanchas naturales son probables y las provocadas por humanos son casi seguras. Se deben evitar todas las zonas de avalanchas. El peligro es muy alto.'}
            },
            monitoringParams: {
                title: 'Parámetros de Monitoreo',
                description: 'Estas son las métricas clave utilizadas para evaluar la actividad de un volcán.',
                seismic: { title: 'Nivel Sísmico', description: 'Se refiere a la frecuencia y magnitud de los terremotos y tremores volcánicos. Un aumento en la sismicidad puede indicar que el magma se está moviendo debajo de la superficie, lo cual es a menudo un precursor de una erupción.'},
                so2: { title: 'Emisión de SO₂', description: 'El dióxido de azufre (SO₂) es un gas volcánico importante. Cambios en la cantidad de SO₂ emitida pueden señalar una mayor probabilidad de una erupción, ya que indica que el magma está más cerca de la superficie.'},
                deformation: { title: 'Deformación del Terreno', description: 'Mide cómo la superficie del volcán se hincha o se deshincha. La acumulación de magma bajo tierra puede hacer que el suelo se infle. Estos cambios se miden con precisión utilizando GPS y otros instrumentos.'},
                thermal: { title: 'Anomalía Térmica', description: 'Se refiere a un aumento de la temperatura en la superficie del volcán, detectado a través de imágenes infrarrojas. Las anomalías térmicas pueden indicar la presencia de magma cerca de la superficie o la actividad de hot fumaroles.'}
            }
        },
        settings: {
            title: 'Configuración',
            description: 'Gestiona las configuraciones de alerta y las preferencias del sistema.',
            notifications: {
                title: 'Preferencias de Notificación',
                description: 'Establece cómo recibes las alertas críticas.',
                suspendTitle: 'Suspender Notificaciones',
                suspendDescriptionActive: 'Las notificaciones automáticas están activas.',
                suspendDescriptionPaused: 'Las notificaciones automáticas están pausadas.',
                addEmailLabel: 'Añadir Dirección de Correo',
                addEmailButton: 'Añadir Correo',
                registeredEmailsLabel: 'Lista de Correos Registrados',
                emailTableHeader: 'Correo Electrónico',
                actionTableHeader: 'Acción',
                noEmails: 'No hay correos registrados.',
                sendTestAlertButton: 'Enviar Alerta de Prueba',
                invalidEmailToast: {
                    title: "Correo Inválido",
                    description: "Por favor, introduce una dirección de correo válida y que no esté ya en la lista.",
                },
                noEmailsToast: {
                    title: "No hay correos",
                    description: "Añade al menos una dirección de correo para enviar una alerta.",
                },
                testAlertSentToast: {
                    title: "Alerta de Prueba Enviada",
                },
                testAlertErrorToast: {
                    title: "Error",
                    description: "No se pudo enviar el correo de prueba.",
                }
            },
            analysisIntervals: {
                title: 'Intervalo de Análisis Automático (Global)',
                description: 'Define la frecuencia con la que el sistema analiza el conjunto completo de volcanes en un ciclo.',
                globalIntervalLabel: 'Intervalo del Ciclo de Análisis',
                minutes1: '1 minuto',
                minutes5: '5 minutos',
                minutes7: '7 minutos',
                minutes10: '10 minutos',
                minutes15: '15 minutos',
                minutes30: '30 minutos',
                hour1: '1 hora',
                saveButton: 'Guardar Cambios',
                saveToast: {
                    title: "Configuración Guardada",
                    description: "El nuevo intervalo de análisis ha sido guardado.",
                }
            },
            language: {
                title: 'Idioma',
                description: 'Selecciona el idioma de la aplicación.',
            },
            appearance: {
                title: 'Apariencia',
                description: 'Personaliza la apariencia de la aplicación.',
                themeLabel: 'Modo Claro / Oscuro',
                toggleThemeSr: 'Cambiar tema',
            }
        },
        volcanoesPage: {
            title: 'Panel de Volcanes',
            description: 'Monitorea volcanes activos de todo el mundo. Para un análisis detallado, ve a la sección de "Análisis Auto".',
            liveCameras: 'Cámaras en Vivo',
            viewOnMap: 'Ver en mapa',
            viewPanel: 'Información Histórica',
        },
        volcanoDetailPage: {
            redirecting: 'Redirecting to analysis dashboard...',
            seismicLevel: 'Seismic Level',
            seismicLevels: {
                low: 'Low',
                moderate: 'Moderate',
                high: 'High',
            },
            seismicLevelDescription: 'Last hour',
            so2Emission: 'SO₂ Emission',
            so2EmissionDescription: 'Daily average',
            deformation: 'Deformation',
            deformationValue: '+0.5 cm',
            deformationDescription: 'Last 24h',
            thermalAnomaly: 'Thermal Anomaly',
            thermalAnomalyValue: 'Slight',
            thermalAnomalyDescription: 'Detected in crater',
            volcanicActivityTrend: 'Volcanic Activity Trend',
            last24hours: 'Last 24 hours',
            historicalContext: 'Historical Context',
            historicalContextDescription: 'Relevant information about behavior.',
            recentNews: 'Noticias Relevantes',
            recentNewsDescription: 'Latest news and updates about {volcanoName}.',
            searchNews: 'Search News',
            newsFetchError: 'Could not load news. Please try again later.',
            newsErrorTitle: 'Error Loading News',
            noRecentNews: 'No se encontraron noticias relevantes.',
            clickToSearch: 'Click "Search News" to see the latest updates.',
            source: 'Source',
        },
        components: {
            cameraFeed: {
                notAvailable: 'Content not available.',
            },
            summaryCard: {
                title: 'AI Summary',
                description: 'Generated summary of the current volcanic state.',
                noSummary: 'The AI analysis summary will appear here.',
            },
            activityChart: {
                tremors: 'Seismic Tremors',
                so2: 'SO₂ (t/day)',
            },
            avalancheRiskChart: {
                riskLevel: 'Risk Level',
            }
        }
    },
    en: {
        sidebar: {
            volcanicAlert: 'Volcanic Alert',
            volcanoes: 'Volcanoes Panel',
            avalanche: 'Avalanche Watch',
            manualAnalysis: 'Manual Analysis',
            reports: 'Reports',
            glossary: 'Glossary',
            settings: 'Settings',
            chatbot: 'AI Assistant',
        },
        chatbot: {
            title: "AI Assistant",
            description: "Chat with an expert volcanologist to get information.",
            chat: {
                placeholder: "Ask me about volcanic activity...",
                initialMessage: "Hello! I'm Volcanic AI, your volcanologist assistant. I can provide you with information about the volcanoes we are monitoring. How can I help you?"
            }
        },
        reports: {
            title: "Report Generator",
            description: "Create and preview reports with volcanic activity from the last 24 hours, ready to print or save as PDF.",
            generate: {
                title: "Generate New Report",
                description: "Choose a volcano and click the button to generate a report preview.",
                selectVolcanoLabel: "Select Volcano",
                selectVolcanoPlaceholder: "Choose a volcano",
                allVolcanoes: "All Volcanoes",
                alertTitle: "Note on Data",
                alertDescription: "The report will be generated using the volcanic activity data stored in your browser from the last 24 hours. Make sure the automatic monitoring system has been running to collect data.",
                button: "Generate Report",
                downloadButton: "Download PDF",
                loadingButton: "Generating...",
            },
            preview: {
                title: "Volcanic Activity Report",
                generatedOn: "Generated on",
                focus: "Focus",
                summaryTitle: "1. Executive Summary",
                recommendationsTitle: "2. Recommendations",
                dataTitle: "3. Detailed Activity Data",
                volcanicActivityTitle: "4. Volcanic Activity Chart (Last 24h)",
                avalancheRiskTitle: "5. Avalanche Risk Chart (Last Week)",
                state: "Detected State",
                timestamp: "Timestamp",
                explanation: "Explanation",
                footer: "This report was automatically generated by the Volcano IA monitoring system."
            },
            noDataToast: {
                title: "Not Enough Data",
                description: "No recent activity was found in the last 24 hours to generate a report."
            },
            successToast: {
                title: "Report Generated",
                description: "The report preview is ready. You can now download it."
            },
            errorToast: {
                title: "Error Generating Report",
                description: "An unexpected error occurred while creating the report."
            }
        },
        analysis: {
            title: 'Manual Analysis',
            description: 'Upload an image or provide a URL for a complete analysis of volcanic activity and avalanche risk.',
            imageSourceCard: {
                title: 'Image Source',
                description: 'Upload an image or enter the URL of a public image.',
                urlTab: 'URL',
                uploadTab: 'Upload',
                imageUrlLabel: 'Image URL',
                fileUploadLabel: 'Upload File',
                preview: 'The image preview will appear here',
                analyzingButton: 'Analyzing...',
                runAnalysisButton: 'Run Analysis',
            },
            resultsCard: {
                title: 'Analysis Results',
                description: 'AI-powered detection and classification.',
                errorTitle: 'Error',
                noResults: 'The results will be displayed here after analysis.',
                volcanicActivityTitle: 'Volcanic Activity Analysis',
                avalancheRiskTitle: 'Avalanche Risk Analysis',
                detectedFeatures: 'Detected Features',
                ashPlume: 'Ash Plume',
                steamGas: 'Steam/Gas',
                lavaGlow: 'Lava Glow',
                ballisticFragment: 'Ballistic Fragment',
                noSignificantFeatures: 'No significant features',
                volcanicState: 'Volcanic State',
                riskLevel: 'Risk Level',
                confidence: 'Analysis Confidence',
                aiExplanation: 'AI Explanation',
            },
            volcanicStates: {
                normal: 'Normal',
                precursor: 'Precursor',
                anomalous_activity: 'Anomalous Activity',
                eruption: 'Eruption'
            },
             error: {
                noImage: "No image provided for analysis.",
                analysisError: "An error occurred during the analysis. Please try again."
            }
        },
        autoAnalysis: {
            title: 'Volcanic Alert Dashboard',
            description: 'Global, automatic monitoring of all volcanoes. Data is updated periodically.',
            analysisOf: 'Analysis of',
            noData: 'No data',
            lastAnalysis: 'Last analysis',
            errorTitle: 'Analysis Error',
            alertLevel: 'Alert Level',
            alertLevelDescription: 'Automatic data will appear here.',
            ashPlume: 'Ash Plume',
            ashPlumeDetected: 'Detected',
            ashPlumeNotDetected: 'Not Detected',
            basedOnImage: 'Based on image analysis',
            lavaGlow: 'Lava Glow',
            lavaGlowDetected: 'Detected',
            lavaGlowNotDetected: 'Not Detected',
            detectedInCrater: 'Detected in crater',
            volcanicActivityTrend: 'Volcanic Activity Trend',
            last24hours: 'Last 24 hours',
            aiExplanation: 'AI Explanation',
            noAnalysisData: 'Analysis data will appear here.',
            analyzing: 'Analyzing',
            pause: 'Pause',
            resume: 'Resume',
            next: 'Next',
            volcanicStates: {
                normal: 'Normal',
                precursor: 'Precursor',
                anomalous_activity: 'Anomalous Activity',
                eruption: 'Eruption'
            },
        },
        avalancheWatch: {
            title: 'Early Avalanche Warning',
            description: 'Global, automatic monitoring to assess avalanche risk across all volcanoes.',
            analysisOf: 'Analysis of',
            noData: 'No data',
            lastAnalysis: 'Last analysis',
            errorTitle: 'Analysis Error',
            riskLevel: 'Risk Level',
            riskLevelDescription: 'Avalanche hazard assessment.',
            analysisConfidence: 'Analysis Confidence',
            analysisConfidenceDescription: 'AI confidence in the assessment',
            pause: 'Pause',
            resume: 'Resume',
            next: 'Next',
        },
        glossary: {
            title: 'Glossary of Terms',
            description: 'Understand the meaning of each alert level and monitoring parameters.',
            volcanicAlertLevels: {
                title: 'Volcanic Alert Levels',
                description: 'These are the states the AI system uses to classify a volcano\'s activity.',
                normal: { title: 'Normal', description: 'The volcano is in its base, non-eruptive state. Seismicity, deformation, and gas emissions are at background levels.'},
                precursor: { title: 'Precursor', description: 'Early signals are detected that could indicate a possible reactivation. This may include increased seismicity, changes in gas emissions, or slight ground deformation. It does not imply an imminent eruption, but requires intensified monitoring.'},
                anomalous: { title: 'Anomalous Activity', description: 'The volcano shows activity above its background levels, with clear and sustained anomalies. Phenomena such as seismic swarms, sporadic ash emissions, or significant changes in gases are detected. The risk of eruption is higher than in the precursor state.'},
                eruption: { title: 'Eruption', description: 'The volcano is in an eruptive process. There is an active expulsion of volcanic material, which may include lava, ash, pyroclastic flows, or high-pressure gases. It represents an immediate danger to nearby areas.'}
            },
            avalancheRiskLevels: {
                title: 'Avalanche Risk Levels',
                description: 'These are the levels used to classify avalanche risk on volcanic slopes.',
                low: { title: 'Low', description: 'Generally safe conditions. The snow is stable and avalanches are unlikely, except in very isolated areas and with extreme terrain.'},
                moderate: { title: 'Moderate', description: 'There is increased instability on specific slopes, especially on steep terrain. Natural avalanches are unlikely, but human-triggered ones are possible. Caution is required.'},
                considerable: { title: 'Considerable', description: 'There is dangerous instability on many slopes. Natural avalanches are possible and human-triggered ones are likely. Travel in avalanche areas is discouraged.'},
                high: { title: 'High', description: 'Very dangerous and widespread instability. Natural avalanches are likely and human-triggered ones are almost certain. All avalanche areas should be avoided. The danger is very high.'}
            },
            monitoringParams: {
                title: 'Monitoring Parameters',
                description: 'These are the key metrics used to assess a volcano\'s activity.',
                seismic: { title: 'Seismic Level', description: 'Refers to the frequency and magnitude of earthquakes and volcanic tremors. An increase in seismicity may indicate that magma is moving beneath the surface, which is often a precursor to an eruption.'},
                so2: { title: 'SO₂ Emission', description: 'Sulfur dioxide (SO₂) is an important volcanic gas. Changes in the amount of SO₂ emitted can signal a higher probability of an eruption, as it indicates that magma is closer to the surface.'},
                deformation: { title: 'Ground Deformation', description: 'Measures how the surface of the volcano swells or deflates. The accumulation of magma underground can cause the ground to inflate. These changes are measured with precision using GPS and other instruments.'},
                thermal: { title: 'Thermal Anomaly', description: 'Refers to an increase in temperature on the surface of the volcano, detected through infrared images. Thermal anomalies may indicate the presence of magma near the surface or the activity of hot fumaroles.'}
            }
        },
        settings: {
            title: 'Settings',
            description: 'Manage alert settings and system preferences.',
            notifications: {
                title: 'Notification Preferences',
                description: 'Set how you receive critical alerts.',
                suspendTitle: 'Suspend Notifications',
                suspendDescriptionActive: 'Automatic notifications are active.',
                suspendDescriptionPaused: 'Automatic notifications are paused.',
                addEmailLabel: 'Add Email Address',
                addEmailButton: 'Add Email',
                registeredEmailsLabel: 'Registered Email List',
                emailTableHeader: 'Email Address',
                actionTableHeader: 'Action',
                noEmails: 'No emails registered.',
                sendTestAlertButton: 'Send Test Alert',
                invalidEmailToast: {
                    title: "Invalid Email",
                    description: "Please enter a valid email address that is not already on the list.",
                },
                noEmailsToast: {
                    title: "No Emails",
                    description: "Add at least one email address to send an alert.",
                },
                testAlertSentToast: {
                    title: "Test Alert Sent",
                },
                testAlertErrorToast: {
                    title: "Error",
                    description: "Could not send test email.",
                }
            },
            analysisIntervals: {
                title: 'Automatic Analysis Interval (Global)',
                description: 'Defines how often the system analyzes the entire set of volcanoes in a cycle.',
                globalIntervalLabel: 'Analysis Cycle Interval',
                minutes1: '1 minute',
                minutes5: '5 minutes',
                minutes7: '7 minutes',
                minutes10: '10 minutes',
                minutes15: '15 minutes',
                minutes30: '30 minutes',
                hour1: '1 hour',
                saveButton: 'Save Changes',
                saveToast: {
                    title: "Settings Saved",
                    description: "The new analysis interval has been saved.",
                }
            },
            language: {
                title: 'Language',
                description: 'Select the application language.',
            },
            appearance: {
                title: 'Appearance',
                description: 'Customize the look and feel of the application.',
                themeLabel: 'Light / Dark Mode',
                toggleThemeSr: 'Toggle theme',
            }
        },
        volcanoesPage: {
            title: 'Volcanoes Panel',
            description: 'Monitor active volcanoes from around the world. For detailed analysis, go to the "Auto Analysis" section.',
            liveCameras: 'Live Cameras',
            viewOnMap: 'View on map',
            viewPanel: 'Historical Information',
        },
        volcanoDetailPage: {
            redirecting: 'Redirecting to analysis dashboard...',
            seismicLevel: 'Seismic Level',
            seismicLevels: {
                low: 'Low',
                moderate: 'Moderate',
                high: 'High',
            },
            seismicLevelDescription: 'Last hour',
            so2Emission: 'SO₂ Emission',
            so2EmissionDescription: 'Daily average',
            deformation: 'Deformation',
            deformationValue: '+0.5 cm',
            deformationDescription: 'Last 24h',
            thermalAnomaly: 'Thermal Anomaly',
            thermalAnomalyValue: 'Slight',
            thermalAnomalyDescription: 'Detected in crater',
            volcanicActivityTrend: 'Volcanic Activity Trend',
            last24hours: 'Last 24 hours',
            historicalContext: 'Historical Context',
            historicalContextDescription: 'Relevant information about behavior.',
            recentNews: 'Relevant News',
            recentNewsDescription: 'Latest news and updates about {volcanoName}.',
            searchNews: 'Search News',
            newsFetchError: 'Could not load news. Please try again later.',
            newsErrorTitle: 'Error Loading News',
            noRecentNews: 'No relevant news found.',
            clickToSearch: 'Click "Search News" to see the latest updates.',
            source: 'Source',
        },
        components: {
            cameraFeed: {
                notAvailable: 'Content not available.',
            },
            summaryCard: {
                title: 'AI Summary',
                description: 'Generated summary of the current volcanic state.',
                noSummary: 'The AI analysis summary will appear here.',
            },
            activityChart: {
                tremors: 'Seismic Tremors',
                so2: 'SO₂ (t/day)',
            },
            avalancheRiskChart: {
                riskLevel: 'Risk Level',
            }
        }
    },
};

    
