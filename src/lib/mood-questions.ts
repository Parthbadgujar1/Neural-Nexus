// src/lib/mood-questions.ts

export type MoodQuestion = {
  id: string;
  text: string;
  options: { value: number; label: string }[];
};

export const moodQuestions: MoodQuestion[] = [
  {
    id: 'q1',
    text: "Over the last few days, how have you been feeling about your daily activities and accomplishments?",
    options: [
        { value: 0, label: "Engaged and proud of what I'm doing." },
        { value: 1, label: "Generally okay, getting things done." },
        { value: 2, label: "Mostly just going through the motions." },
        { value: 3, label: "Struggling to find meaning or satisfaction." }
    ]
  },
  {
    id: 'q2',
    text: "Thinking about your physical well-being, how would you describe your energy levels recently?",
    options: [
        { value: 0, label: "Consistently vibrant and energized." },
        { value: 1, label: "Fairly good, with some expected ups and downs." },
        { value: 2, label: "Often feeling sluggish or low on energy." },
        { value: 3, label: "Feeling completely drained or exhausted." }
    ]
  },
  {
    id: 'q3',
    text: "How would you characterize the state of your mind lately?",
    options: [
        { value: 0, label: "My thoughts feel clear, calm, and focused." },
        { value: 1, label: "My mind is a little busy or distracted at times." },
        { value: 2, label: "I'm often dealing with racing or cluttered thoughts." },
        { value: 3, label: "It feels like my thoughts are chaotic and overwhelming." }
    ]
  },
  {
    id: 'q4',
    text: "Reflecting on your connections with others, how supported do you feel?",
    options: [
        { value: 0, label: "Deeply connected and well-supported." },
        { value: 1, label: "Fairly connected, with a decent support system." },
        { value: 2, label: "Feeling somewhat distant or lonely." },
        { value: 3, label: "Feeling very isolated and disconnected from others." }
    ]
  },
  {
    id: 'q5',
    text: "Have you been able to carve out moments for rest and personal enjoyment?",
    options: [
        { value: 0, label: "Yes, I regularly make time for myself to recharge." },
        { value: 1, label: "I get some time for myself, but I wish it were more." },
        { value: 2, label: "It's been very difficult to find any personal time." },
        { value: 3, label: "I have almost no time for rest or enjoyment at all." }
    ]
  },
  {
    id: 'q6',
    text: "How are you coping with your responsibilities and to-do list?",
    options: [
        { value: 0, label: "I feel on top of things and in control." },
        { value: 1, label: "I'm managing, but it feels like a lot sometimes." },
        { value: 2, label: "I'm starting to feel overwhelmed and falling behind." },
        { value: 3, label: "I feel completely overwhelmed and unable to keep up." }
    ]
  },
  {
    id: 'q7',
    text: "When you're interacting with others, how present and engaged do you feel?",
    options: [
        { value: 0, label: "Fully present and engaged in my conversations." },
        { value: 1, label: "Mostly present, though my mind wanders occasionally." },
        { value: 2, label: "Often distracted or just waiting for it to be over." },
        { value: 3, label: "I feel completely detached and unable to connect." }
    ]
  },
  {
    id: 'q8',
    text: "How mindful have you been about your screen time and digital consumption?",
    options: [
        { value: 0, label: "I have a healthy, intentional relationship with my devices." },
        { value: 1, label: "I probably spend a bit more time scrolling than I'd like." },
        { value: 2, label: "I often get lost in scrolling and feel it's too much." },
        { value: 3, label: "My screen time feels out of control and affects my well-being." }
    ]
  },
  {
    id: 'q9',
    text: "How have you been speaking to yourself lately, especially when things are hard?",
    options: [
        { value: 0, label: "With kindness and self-compassion, like a good friend." },
        { value: 1, label: "I'm trying to be kind, but I can be a little critical." },
        { value: 2, label: "I'm frequently hard on myself or self-critical." },
        { value: 3, label: "My inner critic is very loud and often unkind." }
    ]
  },
  {
    id: 'q10',
    text: "Looking toward the future, how do you feel?",
    options: [
        { value: 0, label: "Hopeful and optimistic about what's to come." },
        { value: 1, label: "Generally neutral, taking it one day at a time." },
        { value: 2, label: "A bit worried or pessimistic about the future." },
        { value: 3, label: "Feeling a sense of dread or hopelessness." }
    ]
  },
  {
    id: 'q11',
    text: "How much have you been able to enjoy simple pleasures, like a good meal or a walk?",
    options: [
        { value: 0, label: "I frequently notice and enjoy the small joys in life." },
        { value: 1, label: "I sometimes take pleasure in these things." },
        { value: 2, label: "I rarely seem to notice or enjoy them anymore." },
        { value: 3, label: "I find no pleasure in things I used to enjoy." }
    ]
  },
  {
    id: 'q12',
    text: "How has your sleep quality been over the past week?",
    options: [
        { value: 0, label: "I'm sleeping soundly and waking up refreshed." },
        { value: 1, label: "My sleep has been mostly okay, with some restlessness." },
        { value: 2, label: "I'm having trouble falling or staying asleep." },
        { value: 3, "label": "My sleep has been consistently poor and un-restful." }
    ]
  },
  {
    id: 'q13',
    text: "How would you describe your current work-life balance?",
    options: [
        { value: 0, label: "Well-balanced; I have clear boundaries between work and personal life." },
        { value: 1, label: "It's okay, but work sometimes bleeds into my personal time." },
        { value: 2, label: "My work and personal life are often blurred and unbalanced." },
        { value: 3, label: "Work completely dominates my life; there is no balance." }
    ]
  },
  {
    id: 'q14',
    text: "How creative or inspired have you felt lately?",
    options: [
        { value: 0, label: "I feel full of new ideas and creative energy." },
        { value: 1, label: "I have moments of inspiration, but they are infrequent." },
        { value: 2, label: "I feel creatively blocked or uninspired." },
        { value: 3, label: "I feel completely drained of any creative impulse." }
    ]
  },
  {
    id: 'q15',
    text: "How have you been managing your finances recently?",
    options: [
        { value: 0, label: "I feel financially secure and in control." },
        { value: 1, label: "I'm managing, but I have some financial worries." },
        { value: 2, label: "I feel stressed and anxious about my financial situation." },
        { value: 3, label: "My financial situation feels overwhelming and out of control." }
    ]
  },
  {
    id: 'q16',
    text: "How satisfied are you with your personal growth and learning?",
    options: [
        { value: 0, label: "I'm actively learning and growing, and I feel good about it." },
        { value: 1, label: "I'm making some progress, but I'd like to do more." },
        { value: 2, label: "I feel stagnant and haven't had much opportunity for growth." },
        { value: 3, label: "I feel like I'm moving backward or am completely stuck." }
    ]
  },
  {
    id: 'q17',
    text: "How would you rate your ability to handle unexpected challenges?",
    options: [
        { value: 0, label: "I feel resilient and confident in my ability to adapt." },
        { value: 1, label: "I can handle them, but they cause me significant stress." },
        { value: 2, label: "I find it very difficult to cope when things don't go as planned." },
        { value: 3, label: "I fall apart or shut down when faced with the unexpected." }
    ]
  },
  {
    id: 'q18',
    text: "How connected do you feel to the world around you (nature, community, etc.)?",
    options: [
        { value: 0, label: "I feel a strong sense of belonging and connection." },
        { value: 1, label: "I feel somewhat connected, but it could be stronger." },
        { value: 2, label: "I mostly feel disconnected from my surroundings." },
        { value: 3, label: "I feel completely adrift and disconnected from everything." }
    ]
  },
  {
    id: 'q19',
    text: "How are you feeling about your body and physical health?",
    options: [
        { value: 0, label: "I feel strong, healthy, and comfortable in my body." },
        { value: 1, label: "I'm generally healthy but have some minor concerns." },
        { value: 2, label: "I have persistent worries about my physical health." },
        { value: 3, label: "I feel my body is letting me down or is in poor health." }
    ]
  },
  {
    id: 'q20',
    text: "How much time have you spent doing things 'just for fun'?",
    options: [
        { value: 0, label: "I make regular time for play and fun." },
        { value: 1, label: "I have some fun, but it's not a priority." },
        { value: 2, label: "It's rare for me to do something just for the fun of it." },
        { value: 3, label: "I can't remember the last time I did something purely for fun." }
    ]
  },
  {
    id: 'q21',
    text: "How easily have you been able to forgive yourself for mistakes?",
    options: [
        { value: 0, label: "I see mistakes as learning opportunities and move on easily." },
        { value: 1, label: "I'm hard on myself at first but can eventually let it go." },
        { value: 2, label: "I tend to dwell on my mistakes for a long time." },
        { value: 3, label: "I am unable to forgive myself and ruminate on my failings." }
    ]
  },
  {
    id: 'q22',
    text: "How would you describe your living environment?",
    options: [
        { value: 0, label: "It's a comfortable, organized, and calming space." },
        { value: 1, label: "It's mostly fine, though a bit cluttered or chaotic at times." },
        { value: 2, label: "It's disorganized and often a source of stress." },
        { value: 3, label: "My environment feels chaotic, stressful, and out of my control." }
    ]
  },
  {
    id: 'q23',
    text: "How often do you feel a sense of gratitude?",
    options: [
        { value: 0, label: "I feel grateful for many things every day." },
        { value: 1, label: "I occasionally pause to feel grateful." },
        { value: 2, label: "I find it difficult to find things to be grateful for." },
        { value: 3, label: "The concept of gratitude feels very distant to me right now." }
    ]
  },
  {
    id: 'q24',
    text: "How much do you feel you are living in alignment with your personal values?",
    options: [
        { value: 0, label: "I feel my actions are a true reflection of my core values." },
        { value: 1, label: "I try to live by my values, but sometimes I compromise." },
        { value: 2, label: "I often feel a conflict between my actions and my values." },
        { value: 3, label: "I feel completely disconnected from my own values." }
    ]
  },
  {
    id: 'q25',
    text: "How would you describe your ability to be alone without feeling lonely?",
    options: [
        { value: 0, label: "I cherish my alone time and feel content in solitude." },
        { value: 1, label: "I'm okay with being alone for short periods." },
        { value: 2, label: "I feel anxious or lonely when I'm by myself." },
        { value: 3, label: "I actively avoid being alone because the loneliness is too strong." }
    ]
  }
];
