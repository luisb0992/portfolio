/**
 * link estáticos para la web
 *
 * @autor  Luis Annunziato: luisannunziato@gmail.com
 * @link https://luisan.dev
 */

import { reactive } from "vue";
import type { Links } from "../Types/common/common";

export default reactive<Links>({
  /** PDF servido por el propio sitio (src/public/assets/cv). Reemplazar el archivo para actualizar el CV. */
  cv: "/assets/cv/Luis-Annunziato-CV.pdf",
});
