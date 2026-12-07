type ReadmeInputs = {
  readme: string;
  pkg: {
    name: string;
    version: string;
    files?: readonly string[];
    description?: string;
    homepage?: string;
    repository?: string | { url: string };
  };
  pictures: readonly { file: string; bytes: number }[];
  job?: string | null;
  apiUrl?: string;
  minSubjects?: number;
};

type ReadmePart =
  | { type: "code"; info: string; body: string; line: number }
  | { type: "prose"; text: string; line: number };

export const REQUIRED_SECTIONS: readonly (readonly [title: string, pattern: RegExp])[];
export function readInputs(root: string): ReadmeInputs;
export function lintReadme(inputs: ReadmeInputs): string[];
export function parts(readme: string): ReadmePart[];
