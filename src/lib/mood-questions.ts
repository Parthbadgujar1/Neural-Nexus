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
  }
];
