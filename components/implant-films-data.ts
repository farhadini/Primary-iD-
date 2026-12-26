// The five treatments: film steps and facts. Used by the films (client) and by
// the side-by-side table on /dental-implant/ (server).
type Step = { at: number; name: string; note: string }
export type ImplantFilm = { id: string; tab: string; name: string; def: string; when: string; out: string; count: string; made: string; note: string; steps: Step[] }

const OUT: Step[] = [
  { at: 0, name: "Where it starts", note: "Teeth that can no longer be saved, top and bottom." },
  { at: 3.2, name: "The failing teeth come out", note: "This clears the way for the implants." },
]

export const IMPLANT_FILMS: ImplantFilm[] = [
  {
    id: "all-on-4", tab: "All-on-4", name: "All-on-4",
    def: "A full set of teeth fixed to four implants in each jaw. They stay in, and only your dentist takes them off.",
    when: "All the teeth in one jaw or both, if you want teeth that stay in",
    out: "Only by your dentist",
    count: "Four in each jaw",
    made: "Acrylic, acrylic on a titanium frame, or zirconia",
    note: "The back two implants lean to reach solid bone, which can avoid a bone graft.",
    steps: [...OUT,
      { at: 5.3, name: "Four implants in the upper jaw", note: "The back two lean, to reach more solid bone." },
      { at: 9.6, name: "Four implants in the lower jaw", note: "Each one works like a new root." },
      { at: 13.6, name: "Connectors go on", note: "One on each implant." },
      { at: 15.7, name: "Your new teeth are attached", note: "One full set on top, one below." },
    ],
  },
  {
    id: "all-on-6", tab: "All-on-6", name: "All-on-6",
    def: "The same fixed teeth, held by six implants in each jaw instead of four. It needs enough healthy bone for the extra two.",
    when: "All the teeth in one jaw or both, when there is bone for six implants",
    out: "Only by your dentist",
    count: "Six in each jaw",
    made: "Acrylic, acrylic on a titanium frame, or zirconia",
    note: "Two more implants share the load. Dr. Gabi chooses four or six from your 3D scan.",
    steps: [...OUT,
      { at: 5.3, name: "Six implants in the upper jaw", note: "Two more than All-on-4, to share the load." },
      { at: 10.3, name: "Six implants in the lower jaw", note: "Each one works like a new root." },
      { at: 14.6, name: "Connectors go on", note: "One on each implant." },
      { at: 16.6, name: "Your new teeth are attached", note: "One full set on top, one below." },
    ],
  },
  {
    id: "snap-on-denture", tab: "Snap-on denture", name: "Implant-supported denture",
    def: "A full denture that snaps onto two to four implants. It stays put while you eat and talk, and you take it out to clean it.",
    when: "All the teeth in one jaw, if you are comfortable with removable teeth",
    out: "Yes, by you, to clean it",
    count: "Two to four in a jaw",
    made: "Acrylic",
    note: "It holds while you eat and talk, but it is still a denture.",
    steps: [...OUT,
      { at: 5.2, name: "A few implants go in", note: "Four on top and two below in this example." },
      { at: 10.3, name: "Snaps go on", note: "One on each implant." },
      { at: 12.4, name: "The denture clicks on", note: "It holds while you eat and talk." },
      { at: 16, name: "It comes off to be cleaned", note: "You take it out yourself, then click it back on." },
    ],
  },
  {
    id: "implant-bridge", tab: "Implant bridge", name: "Implant bridge",
    def: "Two implants hold a bridge of three or four teeth. The teeth next to the gap don’t have to be ground down to support it.",
    when: "Three or four missing teeth in a row",
    out: "Only by your dentist",
    count: "Two",
    made: "Ceramic",
    note: "The healthy teeth beside the gap don’t have to be ground down.",
    steps: [
      { at: 0, name: "Where it starts", note: "Four missing teeth in a row." },
      { at: 3.3, name: "Two implants go into the bone", note: "One at each end of the gap." },
      { at: 7.7, name: "Connectors go on", note: "One on each implant." },
      { at: 9.9, name: "The bridge is attached", note: "Two implants hold all four teeth." },
    ],
  },
  {
    id: "single-tooth", tab: "Single tooth", name: "Single-tooth implant",
    def: "One post with a crown on top. It replaces a single missing tooth and leaves the teeth on either side alone.",
    when: "One missing tooth",
    out: "Only by your dentist",
    count: "One",
    made: "Ceramic",
    note: "The healthy teeth on either side are left alone.",
    steps: [
      { at: 0, name: "Where it starts", note: "One missing tooth, with healthy teeth either side." },
      { at: 3.3, name: "One implant goes into the bone", note: "It takes the place of the missing root." },
      { at: 7, name: "A connector goes on", note: "It holds the new tooth." },
      { at: 8.9, name: "The crown is attached", note: "Matched to the teeth beside it." },
    ],
  },
]
