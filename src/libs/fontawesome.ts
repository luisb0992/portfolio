import { library } from "@fortawesome/fontawesome-svg-core";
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
} from "@fortawesome/free-solid-svg-icons";
import {
  faLinkedinIn,
  faGithub,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

library.add(
  faLinkedinIn,
  faEnvelope,
  faGithub,
  faWhatsapp,
  faFileLines,
  faCode,
  faCube,
  faDatabase,
  faScrewdriverWrench,
  faCheck,
  faArrowDown,
);

export default FontAwesomeIcon;
