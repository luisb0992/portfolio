import FontAwesomeIcon from "@/libs/fontawesome";
import trans from "@/lang/config";
import RRSS from "@/utils/RRSS";
import Links from "@/utils/links";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component("font-awesome-icon", FontAwesomeIcon);
  nuxtApp.vueApp.provide("trans", trans);
  nuxtApp.vueApp.provide("RRSS", RRSS);
  nuxtApp.vueApp.provide("links", Links);
});
