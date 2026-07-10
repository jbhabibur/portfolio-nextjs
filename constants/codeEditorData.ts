// constants/codeEditorData.ts

export interface CodeLineObject {
  key?: string;
  value?: string;
  rawLine?: string;
}

export const codeEditorData: Record<string, CodeLineObject[]> = {
  personal: [
    { rawLine: "const personalInfo = {" },
    { key: "name", value: "'Habibur Rahman'," },
    { key: "role", value: "'Software Engineer'," },
    { key: "phone", value: "'+880 16211 61532'," },
    { key: "email", value: "'habibur.cse.diu@gmail.com'," },
    { key: "location", value: "'Savar, Dhaka, Bangladesh'," },
    { key: "languages", value: "['English', 'Bengali']," },
    { key: "status", value: "'Open for opportunities'," },
    {
      key: "aboutMe",
      value:
        "`Hi, I'm a Python and Django developer with a primary focus on backend development, currently expanding my skills in AWS cloud infrastructure. Additionally, I'm a self-taught full-stack developer proficient in the MERN stack and minimalist frontend systems.`,",
    },
    { rawLine: "};" },
  ],
  education: [
    { rawLine: "const education = {" },
    { key: "degree", value: "'Bachelor of Computer Science and Engineering'," },
    { key: "institution", value: "'Daffodil International University'," },
    { key: "timeline", value: "'2017 - 2021'," },
    { key: "major", value: "'Software Engineering & Web Development'" },
    { rawLine: "};" },
  ],
  hobbies: [
    { rawLine: "const hobbies = [" },
    { rawLine: "  'Exploring New Technologies'," },
    { rawLine: "  'Reading Geo-politics and History'," },
    { rawLine: "  'Traveling'" },
    { rawLine: "];" },
  ],
};
