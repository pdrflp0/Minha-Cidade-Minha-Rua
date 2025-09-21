/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string | object = string> {
      hrefInputParams: { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `${'/(auth)'}/Cadastro` | `/Cadastro`; params?: Router.UnknownInputParams; } | { pathname: `${'/(auth)'}/Styles` | `/Styles`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/Styles` | `/Styles`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/explore` | `/explore`; params?: Router.UnknownInputParams; };
      hrefOutputParams: { pathname: Router.RelativePathString, params?: Router.UnknownOutputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownOutputParams } | { pathname: `/_sitemap`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(auth)'}/Cadastro` | `/Cadastro`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(auth)'}/Styles` | `/Styles`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(tabs)'}/Styles` | `/Styles`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(tabs)'}/explore` | `/explore`; params?: Router.UnknownOutputParams; };
      href: Router.RelativePathString | Router.ExternalPathString | `/_sitemap${`?${string}` | `#${string}` | ''}` | `${'/(auth)'}/Cadastro${`?${string}` | `#${string}` | ''}` | `/Cadastro${`?${string}` | `#${string}` | ''}` | `${'/(auth)'}/Styles${`?${string}` | `#${string}` | ''}` | `/Styles${`?${string}` | `#${string}` | ''}` | `${'/(tabs)'}/Styles${`?${string}` | `#${string}` | ''}` | `/Styles${`?${string}` | `#${string}` | ''}` | `${'/(tabs)'}/explore${`?${string}` | `#${string}` | ''}` | `/explore${`?${string}` | `#${string}` | ''}` | { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `${'/(auth)'}/Cadastro` | `/Cadastro`; params?: Router.UnknownInputParams; } | { pathname: `${'/(auth)'}/Styles` | `/Styles`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/Styles` | `/Styles`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/explore` | `/explore`; params?: Router.UnknownInputParams; };
    }
  }
}
