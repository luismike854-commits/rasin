import type { StoryDefinition } from "../types";
import { taptap } from "./taptap";
import { citadelle } from "./citadelle";
import { manguier } from "./manguier";
import { noailles } from "./noailles";
import { gingerbread } from "./gingerbread";
import { livre } from "./livre";
import { cerfsvolants } from "./cerfsvolants";
import { recif } from "./recif";

/**
 * Catalogue initial (8 aventures). Ces définitions servent de données de démarrage :
 * elles sont importées en base (table `stories`, colonne JSON `content`) par `npm run db:seed`.
 * Les aventures suivantes peuvent être ajoutées sans code via l'import JSON de l'administration.
 */
export const SEED_STORIES: StoryDefinition[] = [taptap, citadelle, manguier, noailles, gingerbread, livre, cerfsvolants, recif];
