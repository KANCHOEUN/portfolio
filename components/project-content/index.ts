import { PigrestInfo, PigrestDiagram } from "./pigrest";
import { ReVerseInfo, ReVerseDiagram } from "./re-verse";
import { ParsleyInfo, ParsleyDiagram } from "./parsley";
import { MocklyInfo, MocklyDiagram } from "./mockly";
import OkHubInfo from "./okhub/Info";
import OkHubDiagram from "./okhub/Diagram";

export const infoContents = {
  okhub: OkHubInfo,
  pigrest: PigrestInfo,
  "re-verse": ReVerseInfo,
  parsley: ParsleyInfo,
  mockly: MocklyInfo,
};

export const diagramContents = {
  okhub: OkHubDiagram,
  pigrest: PigrestDiagram,
  "re-verse": ReVerseDiagram,
  parsley: ParsleyDiagram,
  mockly: MocklyDiagram,
};
