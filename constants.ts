
import type { Session } from './types';

export const COURSE_TITLE = "Diseño de material docente con IA: creatividad, análisis y acompañamiento";
export const COURSE_AUTHOR = "Rodrigo Rodrigues-Silveira";
export const ENROLLMENT_URL = "https://vaporetto.usal.es/preactform/detalleCurso?codigo_curso=6524&ano_academico=2025&convocatoria=1";
export const SPOTIFY_URL = "https://open.spotify.com/show/0aq6OraIYWvjqep9ofQJEe?si=6qJ4asd5Qr6ZJlkdkNw-lA";
export const COURSE_PRICE = "48";

export const syllabusData: Session[] = [
  {
    id: 1,
    title: "Pódcasts y espacios de trabajo enriquecidos con IA",
    date: "17/10/2025",
    duration: "4 horas",
    objectives: [
      "Crear pódcasts automatizados y personalizados con IA",
      "Diseñar espacios de trabajo con IA para estudiantes"
    ],
    contents: [
      {
        title: "a. Pódcasts educativos con IA",
        points: [
          "Creación de pódcasts automatizados a partir de textos, vídeos, etc.",
          "Desarrollo de guiones personalizados.",
          "Combinación de formatos orales (narración, entrevista).",
          "Uso de pódcasts para apoyo teórico y actividades."
        ]
      },
      {
        title: "b. Espacios de trabajo enriquecidos con IA",
        points: [
          "Desarrollo de 'espacios de trabajo autónomo' con herramientas como notebookLM.",
          "Selección y resumen de materiales.",
          "Guías personalizadas para interacción con la IA.",
          "Generación de mapas conceptuales y audios resumidos."
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Ejercicios en clase asistidos por IA",
    date: "24/10/2025",
    duration: "4 horas",
    objectives: [
      "Generar ejercicios didácticos que potencien las capacidades cognitivas",
      "Diseñar prácticas evaluables con apoyo de IA sin sustituir el pensamiento humano"
    ],
    contents: [
      {
        title: "Contenidos",
        points: [
          "Diálogo socrático con la IA como preparación.",
          "Pre-test cognitivo asistido por IA (claridad, dificultad, errores comunes).",
          "Diseño de ejercicios con ejecución humana y corrección por IA.",
          "Modalidades: trabajo individual, grupal, debates, presentaciones.",
          "Errores frecuentes al diseñar ejercicios con IA."
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Corrección, retroalimentación y acompañamiento asistido por IA",
    date: "31/10/2025",
    duration: "4 horas",
    objectives: [
      "Utilizar la IA para reducir la carga docente sin perder control pedagógico",
      "Mejorar la calidad y personalización del feedback"
    ],
    contents: [
      {
        title: "Contenidos",
        points: [
          "Rúbricas automatizadas y transparentes.",
          "Prompts para generar retroalimentación formativa.",
          "Análisis de fortalezas, errores y sugerencias.",
          "Informes individualizados de progreso.",
          "Acompañamiento personalizado en el seguimiento del curso.",
          "Revisión y ajuste de resultados generados por IA.",
          "Ética en la evaluación: sesgo, consentimiento y supervisión."
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Diseño de una clase completa",
    date: "07/11/2025",
    duration: "4 horas",
    objectives: [
      "Integrar lo aprendido en una clase realista con IA como apoyo",
      "Reflexionar sobre límites y posibilidades del uso de IA"
    ],
    contents: [
      {
        title: "Contenidos",
        points: [
          "Estructuración general de una clase asistida por IA.",
          "Preparación de materiales y guías.",
          "Planificación de implementación en aula.",
          "Estrategia de corrección y retroalimentación.",
          "Evaluación de resultados docentes.",
          "Discusión sobre los límites del uso de IA en docencia."
        ]
      }
    ]
  }
];
