
export const EXPERIENCE_LEVELS = [
  {
    value: 'Fresher',
    label: 'Fresher (0–1 years)',
    verbs: ['Developed', 'Built', 'Created', 'Implemented'],
  },
  {
    value: 'Intermediate',
    label: 'Intermediate (1–4 years)',
    verbs: ['Engineered', 'Optimized', 'Improved', 'Integrated'],
  },
  {
    value: 'Experienced',
    label: 'Experienced (4+ years)',
    verbs: ['Architected', 'Led', 'Streamlined', 'Transformed'],
  },
]

const KNOWN_SKILLS = [
  'Python', 'Java', 'C++', 'JavaScript', 'TypeScript',
  'React', 'React.js', 'Node.js', 'FastAPI',
  'SQL', 'MySQL', 'PostgreSQL', 'MongoDB',
  'HTML', 'CSS', 'Tailwind CSS', 'REST API',
  'Git', 'GitHub', 'Docker', 'AWS',
  'Machine Learning', 'Data Analysis',
  'Data Structures', 'Algorithms',
  'Streamlit', 'Flask', 'Django',
]

export const SAMPLE_ENHANCER_INPUT = {
  jobRole: 'Python Developer',
  experienceLevel: 'Fresher',
  originalBullet:
    'Created a student management system using Python and SQL.',
  targetJobDescription:
    'Looking for a Python Developer with Python, SQL, database management and problem-solving skills.',
}

export function buildSampleImprovement({
  originalBullet,
  jobRole,
  experienceLevel,
  targetJobDescription,
}) {
  const original = originalBullet
    .trim()
    .replace(/^[•\-*]\s*/, '')
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '')

  const level =
    EXPERIENCE_LEVELS.find(
      item => item.value === experienceLevel
    ) || EXPERIENCE_LEVELS[0]

  if (!original) {
    throw new Error('Please enter a resume bullet point.')
  }

  // Remove duplicated opening action verbs
  const cleanBody = original.replace(
    /^(developed|built|created|implemented)\s+(developed|built|created|implemented)\s+/i,
    '$1 '
  )

  // Detect skills from resume and job description
  const combinedText =
    `${original} ${targetJobDescription || ''}`.toLowerCase()

  const detectedKeywords = KNOWN_SKILLS.filter(skill =>
    combinedText.includes(skill.toLowerCase())
  )

  // Remove an existing opening verb to avoid duplication
  const body = cleanBody.replace(
    /^(worked on|helped with|helped|assisted with|assisted in|responsible for|created|developed|built|implemented|worked with)\s+/i,
    ''
  )

  const leadVerb = level.verbs[0]

  // Generate a clean and readable resume bullet
  const improvedBullet = `${leadVerb} ${body.charAt(0).toLowerCase()}${body.slice(1)}.`

  return {
    originalBullet: original,
    improvedBullet,
    actionVerbs: level.verbs,
    detectedKeywords: detectedKeywords.slice(0, 10),
    jobRole: jobRole.trim() || 'General Role',
    experienceLevel: level.value,
    hasTargetJd: Boolean(targetJobDescription?.trim()),
  }
}
