import "styled-components";
import { PogoTheme } from "./pogoTheme";
declare module "styled-components" {
  export interface DefaultTheme extends PogoTheme {}
}
