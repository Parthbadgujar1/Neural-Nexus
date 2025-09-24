// src/lib/mood-questions.ts

export type MoodQuestion = {
  id: string;
  text: string;
  options: { value: number; label: string }[];
};

export const moodQuestions: MoodQuestion[] = [
    {
        id: 'q1',
        text: "What's one thing that made you smile today?",
        options: [
            { value: 0, label: "Something small 😄" },
            { value: 2, label: "A few things" },
            { value: 4, label: "Nothing, really" }
        ]
    },
    {
        id: 'q2',
        text: "How has your body been feeling?",
        options: [
            { value: 0, label: "Energized" },
            { value: 2, label: "A little sluggish" },
            { value: 4, label: "Tired or achy" }
        ]
    },
    {
        id: 'q3',
        text: "Do you feel like your thoughts are racing or are they calm?",
        options: [
            { value: 0, label: "Calm and clear" },
            { value: 2, label: "A little busy" },
            { value: 4, label: "Racing and hard to control" }
        ]
    },
    {
        id: 'q4',
        text: "How do you feel about your social interactions lately?",
        options: [
            { value: 0, label: "Feeling connected and supported" },
            { value: 2, label: "A bit disconnected" },
            { value: 4, label: "Like I'm isolating myself" }
        ]
    },
    {
        id: 'q5',
        text: "Are you finding time for yourself to relax and recharge?",
        options: [
            { value: 0, label: "Yes, plenty of time" },
            { value: 2, label: "A little bit" },
            { value: 4, label: "No, not at all" }
        ]
    },
    {
        id: 'q6',
        text: "How are you managing your to-do list?",
        options: [
            { value: 0, label: "Productive and on track" },
            { value: 2, label: "Getting some things done" },
            { value: 4, label: "Feeling behind and overwhelmed" }
        ]
    },
    {
        id: 'q7',
        text: "When you're with people, do you feel like you're truly present?",
        options: [
            { value: 0, label: "Yes, fully present" },
            { value: 2, label: "Sometimes, my mind wanders" },
            { value: 4, label: "No, I feel detached" }
        ]
    },
    {
        id: 'q8',
        text: "What's your relationship with your phone or screen time like?",
        options: [
            { value: 0, label: "Balanced" },
            { value: 2, label: "A bit too much scrolling" },
            { value: 4, label: "Consuming most of my free time" }
        ]
    },
    {
        id: 'q9',
        text: "Have you been practicing any self-compassion?",
        options: [
            { value: 0, label: "Yes, I'm kind to myself" },
            { value: 2, label: "I'm trying to" },
            { value: 4, label: "No, I'm often hard on myself" }
        ]
    },
    {
        id: 'q10',
        text: "When you look in the mirror, how do you feel?",
        options: [
            { value: 0, label: "Content and accepting" },
            { value: 2, label: "Neutral" },
            { value: 4, label: "Critical or unhappy" }
        ]
    },
    {
        id: 'q11',
        text: "Do you feel like you have a clear purpose or direction right now?",
        options: [
            { value: 0, label: "Yes, I have a clear path" },
            { value: 2, label: "I'm figuring it out" },
            { value: 4, label: "No, I feel lost" }
        ]
    },
    {
        id: 'q12',
        text: "How often do you step outside and get some fresh air?",
        options: [
            { value: 0, label: "Daily" },
            { value: 2, label: "A few times a week" },
            { value: 4, label: "Rarely or not at all" }
        ]
    },
    {
        id: 'q13',
        text: "Have you been able to express your feelings and emotions when you need to?",
        options: [
            { value: 0, label: "Yes, I'm open" },
            { value: 2, label: "Sometimes, it's hard" },
            { value: 4, label: "No, I keep them to myself" }
        ]
    },
    {
        id: 'q14',
        text: "How do you feel about your current stress levels?",
        options: [
            { value: 0, label: "Manageable" },
            { value: 2, label: "A little high" },
            { value: 4, label: "Very high, it's overwhelming" }
        ]
    },
    {
        id: 'q15',
        text: "What's the last new thing you learned or discovered?",
        options: [
            { value: 0, label: "Something interesting" },
            { value: 2, label: "Nothing new lately" },
            { value: 4, label: "Can't remember" }
        ]
    }
];
