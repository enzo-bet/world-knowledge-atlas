// Kinds of knowledge, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  theorem: { n: "Theorems", count: 1486, min: 3, person: 0, f: ["Field", "Named after", "Proved by"] },
  problem: { n: "Conjectures and open problems", count: 439, min: 2, person: 0, f: ["Field", "Named after", "Proposed by"] },
  mathconcept: { n: "Mathematical ideas, shapes and constants", count: 475, min: 12, person: 0, f: ["Field", "Named after"] },
  algorithm: { n: "Algorithms", count: 411, min: 3, person: 0, f: ["Inventor", "Field"] },
  law: { n: "Laws, equations and constants of science", count: 382, min: 3, person: 0, f: ["Field", "Named after", "Discovered by"] },
  element: { n: "Chemical elements", count: 164, min: 1, person: 0, f: ["Symbol", "Discovered by", "Named after"] },
  theory: { n: "Scientific theories", count: 565, min: 5, person: 0, f: ["Field", "Proposed by"] },
  experiment: { n: "Famous experiments", count: 131, min: 3, person: 0, f: ["Field", "Performed by"] },
  invention: { n: "Inventions", count: 65, min: 3, person: 0, f: ["Inventor"] },
  unit: { n: "Units of measurement", count: 49, min: 10, person: 0, f: ["Measures", "System"] },
  disease: { n: "Diseases", count: 31, min: 20, person: 0, f: ["Specialty", "Symptoms"] }
};
