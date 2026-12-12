export const storyData = {
  title: "Miles Apart, Same Orbit",
  subtitle: "A quiet universe built for two",
  couple: {
    partnerA: "Akash",
    partnerB: "Theju",
    startDate: "2024-12-08T00:00:00+05:30",
    nextMeetupDate: "2026-12-29T10:00:00+05:30",
    nextMeetupLabel: "Until December 29th — same city, same orbit",
  },
  locations: {
    cityA: {
      name: "Vellore",
      timezone: "Asia/Kolkata",
      label: "VLR",
    },
    cityB: {
      name: "Chennai",
      timezone: "Asia/Kolkata",
      label: "MAA",
    },
    distanceKm: "140 km",
    distanceNote: "One hundred forty kilometers, zero distance in spirit",
  },
  memories: [
    {
      id: "mem-1",
      title: "The Golden Hour Walk",
      date: "July 1, 2025",
      caption: "When five minutes felt like five seconds.",
      backstory:
        "We walked until the streetlights flickered on and neither of us wanted to check the time. That evening still lives in warm amber.",
      image: `${import.meta.env.BASE_URL}photos/1.jpg`,
      accentColor: "#f59e0b",
    },
    {
      id: "mem-2",
      title: "Rain & Filter Coffee",
      date: "September 6, 2025",
      caption: "Laughing under one too-small umbrella.",
      backstory:
        "Everything got soaked except our mood. You stole the last sip of coffee and swore it was for 'quality control.'",
      image: `${import.meta.env.BASE_URL}photos/2.jpg`,
      accentColor: "#fb7185",
    },
    {
      id: "mem-3",
      title: "Midnight Video Calls",
      date: "November 18, 2025",
      caption: "Falling asleep on FaceTime across two skies.",
      backstory:
        "Your ceiling fan, my desk lamp, and three hours of talking about nothing and everything until one of us drifted off first.",
      image: `${import.meta.env.BASE_URL}photos/3.jpeg`,
      gradient: ["#1e1b4b", "#be185d"],
      accentColor: "#a78bfa",
    },
    {
      id: "mem-4",
      title: "Airport Departure Gate",
      date: "January 12, 2026",
      caption: "The hardest 'see you soon' yet.",
      backstory:
        "We promised no tears at security—and both broke the promise within thirty seconds. Already counting down to the next arrival gate.",
      image: `${import.meta.env.BASE_URL}photos/4.jpg`,
      gradient: ["#0f172a", "#d97706"],
      accentColor: "#38bdf8",
    },
  ],
  wrapped: {
    headline: "Us, Wrapped",
    subheadline: "Every late night, every mile, every orbit",
    stats: [
      {
        id: "stat-days",
        value: "734",
        unit: "Days in Orbit",
        detail: "Since December 8, 2024 — and counting every sunrise between us",
      },
      {
        id: "stat-calls",
        value: "16,000",
        unit: "Late-Night Call Minutes",
        detail: "Night voice calls",
      },
    ],
    soundtrack: [
      {
        id: "track-1",
        title: "Him",
        artist: "Akash's POV",
        durationLabel: "",
        mood: "Warm Rhodes & Starlight",
        // Ambient chord frequencies (Hz) for built-in 15s Web Audio synthesizer if no MP3 is provided
        chords: [
          [261.63, 329.63, 392.0, 493.88],
          [220.0, 261.63, 329.63, 392.0],
          [174.61, 220.0, 261.63, 329.63],
          [196.0, 246.94, 293.66, 392.0],
        ],
        audioUrl: `${import.meta.env.BASE_URL}audio/him.aac`,
      },
      {
        id: "track-2",
        title: "Her",
        artist: "Theju's POV",
        durationLabel: "",
        mood: "Soft Felt Piano",
        chords: [
          [293.66, 349.23, 440.0, 523.25],
          [246.94, 293.66, 392.0, 493.88],
          [220.0, 261.63, 329.63, 440.0],
          [196.0, 246.94, 293.66, 349.23],
        ],
        audioUrl: `${import.meta.env.BASE_URL}audio/her.mp3`,
      },
    ],
    littleThings: {
      totalMessages: "420,000",
      floatingEmojis: Array.from(
        { length: 47 },
        (_, i) => `${import.meta.env.BASE_URL}photos/emojis/emoji-${i}.png`
      ),
    },
  },
  openWhenNotes: [
    {
      id: "note-1",
      prompt: "Open when you miss me",
      title: "For the quiet evenings",
      message:
        "When ur day slows down and u start missing me i wish i could just walk in and hug u and sit there and talk like we no one else exists. Even when we r appart or not talking or texting ur right there in the middle of my thoughts and i miss u soo much every moment.",
      signature: "Always yours, across every mile",
    },
    {
      id: "note-2",
      prompt: "Open when you've had a long day",
      title: "Leave the weight at the door",
      message:
        "Ik u've given ur best and im really proud of you. Ur the most hard working person ik and its okie to stop once in a while and relax and take a break and im always there with u no matter what u do so stop worrying ull be just fineee",
      signature: "Sending the biggest hug",
    },
    {
      id: "note-3",
      prompt: "Open when you can't sleep",
      title: "3:00 AM thoughts",
      message:
        "Its dark and quite and all I can do is think about u. During the day everything moves so fast classes lunch and back to class again but late at night its just u. Even if you r not close ur the most easiest and relaxing part of my day. I hope ur sleeping well and u have a beautiful day tmrw. I lovee youuu soo muchh!!",
      signature: "Dream of us",
    },
    {
      id: "note-4",
      prompt: "",
      title: "",
      message: "",
      signature: "",
    },
  ],
};
