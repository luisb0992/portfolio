import { config, library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import {
  faEnvelope,
  faFileLines,
  faCode,
  faCube,
  faDatabase,
  faScrewdriverWrench,
  faCheck,
  faArrowDown,
  faSun,
  faMoon,
} from "@fortawesome/free-solid-svg-icons";
import {
  faLinkedinIn,
  faGithub,
  faWhatsapp,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";

/* Evita el flash de iconos enormes al hidratar */
config.autoAddCss = false;

library.add(
  faLinkedinIn,
  faEnvelope,
  faGithub,
  faWhatsapp,
  faInstagram,
  faFileLines,
  faCode,
  faCube,
  faDatabase,
  faScrewdriverWrench,
  faCheck,
  faArrowDown,
  faSun,
  faMoon,
);

export default FontAwesomeIcon;
