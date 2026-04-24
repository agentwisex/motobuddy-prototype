import type { HelpRequest } from "@/lib/types";

export const helpRequests: HelpRequest[] = [
  {
    id: "h_1",
    requesterName: "Maruf",
    title: "Need a litre of Petrol",
    description: "My bike ran out on Road 27. Will pay cash on delivery.",
    distanceMeters: 800,
    offeredTaka: 200,
    postedMinutesAgo: 7,
  },
  {
    id: "h_2",
    requesterName: "Nazmul",
    title: "Flat tyre — need air pump",
    description: "Stuck near Dhanmondi Lake 4. Can anyone nearby help?",
    distanceMeters: 450,
    offeredTaka: 100,
    postedMinutesAgo: 12,
  },
  {
    id: "h_3",
    requesterName: "Farhan",
    title: "Need jump start",
    description: "Battery dead at Sat Masjid Road. Jumper cables needed.",
    distanceMeters: 1200,
    offeredTaka: 300,
    postedMinutesAgo: 18,
  },
  {
    id: "h_4",
    requesterName: "Imran",
    title: "Chain came off",
    description: "Can't ride further. Looking for a mechanic or tools.",
    distanceMeters: 2100,
    offeredTaka: 400,
    postedMinutesAgo: 25,
  },
];
