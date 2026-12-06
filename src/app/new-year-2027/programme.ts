type ProgrammeDay = {
  date: string;
  dateLabel: string;
  weekday: string;
  title: string;
  image: string;
  imageAlt: string;
  events: { time: string; title: string; detail: string }[];
};

export const programme: ProgrammeDay[] = [
  {
    date: "2026-12-30",
    dateLabel: "30 Dec",
    weekday: "Wednesday",
    title: "Arrival & welcome",
    image: "/gallery/Property/IMG-20250402-WA0072.jpg",
    imageAlt: "A thatched cottage framed by palms at Corbett The Grand",
    events: [
      { time: "12:00", title: "Punjabi dhol & tikka welcome", detail: "Non-alcoholic welcome drinks on arrival in the welcome area." },
      { time: "13:30–15:30", title: "Lunch", detail: "A-Block Restaurant" },
      { time: "16:00–17:00", title: "Wildlife film screening", detail: "Movie Theatre" },
      { time: "17:30–18:30", title: "High tea", detail: "C-Block Lawn" },
      { time: "18:30–19:30", title: "Kumaoni dance performance", detail: "C-Block Lawn" },
      { time: "19:30–22:00", title: "Live singing, followed by a DJ", detail: "C-Block Lawn. Live snacks, non-alcoholic drinks and mocktails." },
      { time: "20:30–22:30", title: "Buffet dinner", detail: "C-Block Restaurant" },
    ],
  },
  {
    date: "2026-12-31",
    dateLabel: "31 Dec",
    weekday: "Thursday",
    title: "New Year’s Eve",
    image: "/gallery/pool/IMG-20241212-WA0037.jpg",
    imageAlt: "The resort pool and courtyard illuminated at night",
    events: [
      { time: "08:30–10:30", title: "Breakfast", detail: "C-Block Restaurant" },
      { time: "10:00–13:30", title: "Children’s carnival", detail: "Games, drawing and cupcake competitions at the kids’ park." },
      { time: "All day", title: "Horse, camel and ATV rides", detail: "Carry Catcher is also available." },
      { time: "13:30–15:30", title: "Lunch", detail: "C-Block Restaurant" },
      { time: "17:00–18:00", title: "High tea, tambola & games", detail: "C-Block Lawn" },
      { time: "20:00–00:00", title: "New Year’s Eve celebration", detail: "C-Block Lawn. A live band, dance shows and a DJ, with live snacks, chaat, soft drinks and an IMFL bar." },
      { time: "21:00 onward", title: "Gala buffet dinner", detail: "C-Block Restaurant" },
      { time: "00:00", title: "Midnight cake cutting", detail: "C-Block Lawn" },
    ],
  },
  {
    date: "2027-01-01",
    dateLabel: "1 Jan",
    weekday: "Friday",
    title: "New Year’s Day",
    image: "/gallery/Property/IMG-20250403-WA0024.jpg",
    imageAlt: "The palm-lined path through the resort gardens in daylight",
    events: [
      { time: "08:30–10:30", title: "Farewell breakfast", detail: "C-Block Restaurant, followed by departure." },
    ],
  },
];
