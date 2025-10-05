import React from 'react';
import { LearnerAttribute, ThinkingRoutine, CommunityPost, Example, MediaType } from './types';
import { ThreeCsTemplate } from './components/templates/ThreeCsTemplate';
import { WhysOfTheWorldTemplate } from './components/templates/WhysOfTheWorldTemplate';
import { CuriosityDigTemplate } from './components/templates/CuriosityDigTemplate';
import { KnowNotKnowTemplate } from './components/templates/KnowNotKnowTemplate';
import { ThinkPairShareTemplate } from './components/templates/ThinkPairShareTemplate';

export const ALL_ROUTINES: ThinkingRoutine[] = [
  {
    id: '3cs',
    name: 'The 3 C\'s: Check, Challenge, Crack',
    attribute: LearnerAttribute.Creative, // Recategorized from Curious to Creative
    description: 'A routine to activate prior knowledge, identify areas of confusion, and collaboratively solve difficult concepts.',
    targetDisposition: 'Encourages students to assess their own understanding, pinpoint knowledge gaps, and leverage peer learning to overcome challenges.',
    steps: [
      { title: 'Check', description: 'List 3-5 key facts you already know about the topic. This activates prior knowledge.' },
      { title: 'Challenge', description: 'Identify 2-3 things you don\'t fully understand. This helps pinpoint areas for growth.' },
      { title: 'Crack', description: 'A volunteer "One-Minute Expert" explains a tricky concept to the class, clarifying misunderstandings.' },
    ],
    interactiveTemplateComponent: ThreeCsTemplate,
    chatGptPrompt: (subject, topic) => `
As an expert in ${subject}, I am preparing a lesson on "${topic}" using the '3 C's' thinking routine (Check, Challenge, Crack). Please generate the following content for my students:

1.  **Check Phase:** Provide 5-7 key, foundational facts about "${topic}" that students should already know. These should be clear and concise.
2.  **Challenge Phase:** Formulate 3-4 common questions or points of confusion related to "${topic}" that students might struggle with. These should encourage deeper thinking.
3.  **Crack Phase:** Write a clear, simple, and engaging "One-Minute Expert" explanation for one of the challenging concepts you listed. Use an analogy if possible.
`,
    detailedExplanation: {
      whatIsIt: "This routine is a powerful strategy for making learning visible. It helps students activate their existing knowledge about a topic, identify specific areas where they are confused, and then collaboratively \"crack\" those difficult concepts. Instead of a passive review session, it turns the process into an active, diagnostic, and collaborative experience.",
      howToUse: {
        title: "How to use it in different subjects:",
        subjects: [
          { name: "Science", description: "Before a lesson on photosynthesis, students could Check by listing facts about plants and energy. They might Challenge the chemical equation itself. A peer can then Crack the concept by explaining the role of chlorophyll." },
          { name: "History", description: "When studying the causes of World War I, students can Check key events and figures. They might Challenge the complex web of alliances. The class can then Crack the \"powder keg\" analogy by explaining the context of Archduke Ferdinand's assassination." },
          { name: "Mathematics", description: "To review algebraic equations, students Check the order of operations (BEDMAS/PEMDAS). They could Challenge how to handle quadratic formulas, and a peer can Crack it by walking through a problem on the board." }
        ]
      }
    }
  },
  {
    id: 'whys-of-the-world',
    name: 'The \'Whys\' of the World',
    attribute: LearnerAttribute.Curious,
    description: 'A routine for developing curiosity about everyday objects, concepts, and systems we often take for granted.',
    targetDisposition: 'Developing curiosity about the world around us – its topics, devices, concepts, customs, laws, natural objects, etc. – that we often take for granted.',
    steps: [
      { title: 'What is something I already know a fair amount about?', description: 'Choose a thing, device, situation, custom, law, event, etc. that you know something about.' },
      { title: 'Why is this the way it is?', description: 'Explore why it is the way it is. Did natural forces make it that way? Is it something with a purpose? Does it reflect our culture?' },
      { title: 'How could it be different?', description: 'Think of versions that might work better, how to fix it if it does harm, or how it is different in other parts of the world or in the past.' },
    ],
    interactiveTemplateComponent: WhysOfTheWorldTemplate,
    chatGptPrompt: (subject, topic) => `
I am a ${subject} teacher exploring the topic of "${topic}" with my students using "The 'Whys' of the World" thinking routine. Please generate a set of exploratory questions and ideas based on the three steps:

1.  **What do I know?:** Briefly summarize the core function or concept of "${topic}".
2.  **Why is it this way?:** Provide 3-5 potential reasons (historical, functional, cultural, scientific) that explain why "${topic}" exists or works in its current form.
3.  **How could it be different?:** Suggest 3 innovative or alternative ways "${topic}" could be designed, function, or be perceived. Consider variations from different cultures, time periods, or even futuristic concepts.
`,
    detailedExplanation: {
      whatIsIt: "This routine is all about cultivating deep curiosity for the world around us. It encourages students to look at everyday objects, systems, or concepts that we often take for granted and question why they are the way they are. It pushes students to think like designers, historians, and innovators.",
      howToUse: {
        title: "How to use it in different subjects:",
        subjects: [
          { name: "Design & Technology", description: "Students could analyze a simple fork. They'd explore why it has four tines (its history and function) and then brainstorm how it could be different (a spork, specialized forks, etc.)." },
          { name: "Social Studies/Civics", description: "The class could investigate traffic laws. They can question why we drive on a specific side of the road and then consider how it could be different, like a dynamic traffic flow system." },
          { name: "Biology", description: "Using the human hand as a topic, students can explore why it has five fingers and an opposable thumb. They can then explore how it could be different by looking at the appendages of other animals." }
        ]
      }
    }
  },
  {
    id: 'curiosity-dig',
    name: 'Curiosity Dig',
    attribute: LearnerAttribute.Curious,
    description: 'A routine for intentionally fostering and deepening curiosity about any topic through layered questioning.',
    targetDisposition: 'Building the skill of intentionally fostering curiosity about a topic. It helps cultivate curiosity about any topic we encounter.',
    steps: [
      { title: 'Initial Question', description: 'What is one QUESTION about the topic that you would like to know the answer to?' },
      { title: 'Dig Deeper', description: 'What questions would help you DIG INTO the original question? Ask clarifying or expanding questions.' },
      { title: 'Second Round Dig', description: 'Now ask questions that help you DIG INTO your second-round questions. After generating, consider which questions would be most interesting to pursue.' },
    ],
    interactiveTemplateComponent: CuriosityDigTemplate,
    chatGptPrompt: (subject, topic) => `
I am planning a ${subject} lesson on "${topic}" using the "Curiosity Dig" thinking routine. Please help me generate a questioning pathway for my students:

1.  **Initial Question:** Propose a broad, engaging "Level 1" question about "${topic}" to spark initial curiosity.
2.  **Dig Deeper:** Based on that initial question, generate 3-4 "Level 2" questions that would help students dig into the original question. These should be more specific.
3.  **Second Round Dig:** For one of the "Level 2" questions, generate 2-3 "Level 3" questions that dig even deeper, perhaps asking for evidence, implications, or connections to other concepts.
`,
    detailedExplanation: {
      whatIsIt: "This routine teaches students the skill of intentionally deepening their own curiosity. Instead of being satisfied with a surface-level question, it provides a framework for digging deeper through layered questioning, tunneling down to a more profound and nuanced understanding of a topic.",
      howToUse: {
        title: "How to use it in different subjects:",
        subjects: [
          { name: "Science", description: "The initial question might be, \"Why is the sky blue?\" A Deeper Dig could be, \"What is in the atmosphere that affects light?\" A Second Round Dig could then be, \"How does the size of atmospheric particles relate to the wavelength of light they scatter?\"" },
          { name: "History", description: "Start with, \"Why did the Roman Empire fall?\" The Deeper Dig could be, \"Which internal factors were most significant?\" The Second Round Dig could then be, \"What evidence do we have for economic instability in the 3rd century?\"" },
          { name: "Literature", description: "A student asks, \"Is Hamlet truly mad?\" The Deeper Dig might be, \"What was the definition of 'madness' in Shakespeare's time?\" The Second Round Dig could explore, \"How does Hamlet's use of language change when he is feigning madness versus when he is alone?\"" }
        ]
      }
    }
  },
  {
    id: 'know-not-know',
    name: 'Know | Not Know | Want to Know',
    attribute: LearnerAttribute.Curious,
    description: 'A routine for reducing uncertainty by exploring what is known, unknown, and desired to be known.',
    targetDisposition: 'Motivation to reduce uncertainty or lack of understanding by seeking more information, perspectives, ideas, and experiences. Embracing the reality that we do not know all the answers, and developing the humility to be curious, to learn and to grow intellectually.',
    steps: [
        { title: 'What do I KNOW about it?', description: 'List four or five key things you already know.' },
        { title: 'What do I NOT KNOW?', description: 'Create a list of questions about it that you have no answer to.' },
        { title: 'What do I WANT TO KNOW?', description: 'Look over the list of questions and select 1-2 that you want to learn more about.' },
    ],
    interactiveTemplateComponent: KnowNotKnowTemplate,
    chatGptPrompt: (subject, topic) => `
I am planning a ${subject} lesson on "${topic}" using the "Know | Not Know | Want to Know" thinking routine. Please generate content for my students:

1.  **Know:** Provide 4-5 common facts or concepts about "${topic}" that students might already know.
2.  **Not Know:** Formulate 3-4 probing questions about "${topic}" that would challenge students and reveal gaps in their understanding.
3.  **Want to Know:** Suggest 2 intriguing avenues of inquiry or deeper research questions based on the 'Not Know' section to spark genuine curiosity.
`
  },
  {
    id: 'team-think-pair-share',
    name: 'Team Think-Pair-Share',
    attribute: LearnerAttribute.Collaborative,
    description: 'A classic routine to encourage individual thinking, partner discussion, and whole-class sharing.',
    targetDisposition: 'Fosters active listening, articulate communication, and the confidence to share ideas within a group setting.',
    steps: [
      { title: 'Think', description: 'Individually, students think about a question or prompt and jot down their ideas.' },
      { title: 'Pair', description: 'Students pair up to discuss their individual thoughts, building on each other\'s ideas.' },
      { title: 'Share', description: 'Pairs share their combined ideas with the rest of the class, fostering a group discussion.' },
    ],
    interactiveTemplateComponent: ThinkPairShareTemplate,
    chatGptPrompt: (subject, topic) => `
I am a ${subject} teacher preparing a lesson on "${topic}" using the 'Think-Pair-Share' routine. Please generate the following:

1.  **A compelling "Think" prompt:** Create an open-ended question about "${topic}" that encourages individual reflection and diverse responses.
2.  **"Pair" discussion points:** Suggest 2-3 guiding questions or points for pairs to discuss to deepen their conversation.
3.  **"Share" facilitation ideas:** Provide a strategy for effectively gathering and synthesizing the shared ideas from the whole class.
`
  },
];

export const CURIOUS_ROUTINES: ThinkingRoutine[] = ALL_ROUTINES.filter(
  (r) => r.attribute === LearnerAttribute.Curious
);

export const COLLABORATIVE_ROUTINES: ThinkingRoutine[] = ALL_ROUTINES.filter(
  (r) => r.attribute === LearnerAttribute.Collaborative
);


export const MOCK_EXAMPLES: Example[] = [
    {
        id: 'ex1',
        title: 'Curiosity Dig: The Water Cycle',
        subject: 'Science',
        keyStage: 'KS3',
        topic: 'The Water Cycle',
        routineId: 'curiosity-dig',
        templateContent: {
            initial: 'Is climate change affecting the water cycle?',
            deeper: '• How does a higher temperature affect evaporation?\n• Does more water vapor in the atmosphere lead to more intense rain?',
            second: '• What is the evidence linking atmospheric water vapor to extreme weather events?\n• How can we model these changes to predict future impact?'
        },
    },
    {
        id: 'ex2',
        title: 'The \'Whys\' of the World: The Berlin Wall',
        subject: 'History',
        keyStage: 'KS4',
        topic: 'The Cold War',
        routineId: 'whys-of-the-world',
        templateContent: {
            know: 'It was a guarded concrete barrier that physically and ideologically divided Berlin from 1961 to 1989.',
            why: 'It was built by East Germany (GDR) to stop its citizens from fleeing to the democratic West. It became a symbol of the "Iron Curtain" separating Western Europe and the Eastern Bloc.',
            different: 'What if it had been a demilitarized zone instead of a wall? How did its existence affect the art and culture of West Berlin? Could a similar division exist today with digital borders?'
        },
    },
    {
        id: 'ex3',
        title: 'Know | Not Know | Want to Know: Symbolism in \'Macbeth\'',
        subject: 'English Literature',
        keyStage: 'KS5',
        topic: 'Shakespeare\'s Macbeth',
        routineId: 'know-not-know',
        templateContent: {
            know: [
                '• Blood symbolizes guilt.',
                '• The dagger represents Macbeth\'s bloody ambition.',
                '• Weather reflects the unnatural events.',
                '• Sleep symbolizes innocence and peace.',
            ],
            notKnow: [
                '• What does clothing symbolize beyond just rank?',
                '• Is the recurring "child" imagery only about heirs?',
                '• Why is the number three so prevalent?',
            ],
            wantToKnow: [
                '• I want to research the symbolic meaning of clothing in Jacobean times.',
                '• I want to explore how the symbolism of childhood connects to the theme of the future.',
            ]
        },
    },
    {
        id: 'ex4',
        title: 'Think-Pair-Share: Solving Linear Equations',
        subject: 'Mathematics',
        keyStage: 'KS3',
        topic: 'Algebra',
        routineId: 'team-think-pair-share',
        templateContent: {
            think: 'What are the key steps to solve the equation 3x + 7 = 19? What is the most common mistake someone might make?',
            pair: 'Compare your steps with your partner. Did you both identify the same potential mistake? Try to solve a different equation together: 5(x - 2) = 25.',
            share: 'Our group agreed that the first step is to isolate the variable term by subtracting 7 from both sides. A common mistake is to add 7 instead of subtracting.'
        },
    },
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 1,
    author: 'Current User', // To demonstrate editing
    subject: 'Computer Science',
    topic: 'Network Protocols',
    explanation: 'I discussed network protocols on 18/02 and then ran the 3 C\'s activity on 19/02. It was a great success for revising key concepts and the "Crack" phase really helped clarify misunderstandings. The peer-to-peer interaction was fantastic!',
    media: [
      { type: MediaType.Image, url: 'https://i.imgur.com/kP7tq2b.png' },
      { type: MediaType.Image, url: 'https://i.imgur.com/T5x17nE.jpeg' },
      { type: MediaType.File, url: '/assets/lesson-plan.pdf', name: 'My Lesson Plan.pdf' }
    ],
    reactions: {
      likes: 12,
    },
    comments: [
      { id: 1, author: 'John Smith', text: 'This is a great idea! I\'m going to try this with my history class when we cover the World Wars.' },
      { id: 2, author: 'Jane Doe', text: 'I love how visual their notes are. Did you provide the template or did they create the structure themselves?' },
    ],
  },
  {
    id: 2,
    author: 'Alex Johnson',
    subject: 'Design & Technology',
    topic: 'Product Analysis',
    explanation: 'We started our design unit with a simple object: a Coca-Cola can. The students came up with amazing questions about its shape, material, branding, and history. It was a 15-minute activity that sparked a week-long inquiry project!',
    media: [
      { type: MediaType.Image, url: 'https://i.imgur.com/T5x17nE.jpeg' },
      { type: MediaType.File, url: '/assets/worksheet.docx', name: 'Student Worksheet.docx' }
    ],
    reactions: {
      likes: 25,
    },
    comments: [],
  },
];

export const ICONS = {
    creative: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>,
    curious: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    collaborative: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
    committed: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>,
    compassionate: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
    critical: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20" /></svg>
};