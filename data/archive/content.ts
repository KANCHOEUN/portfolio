import { okhub } from "../okhub";
import { mockly } from "./mockly";
import { pigrest } from "./pigrest";
import { focus } from "./focus";
import { reverse } from "./re-verse";
import { parsley } from "./parsley";
import type { ProjectContent } from "./types";
import type { Book } from "./books";
export const content: Record<Book["slug"], ProjectContent> = {
  okhub,
  mockly,
  pigrest,
  focus,
  "re-verse": reverse,
  parsley,
};
