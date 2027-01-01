# Nestar Demo: Project Introduction and Architecture

## 1. What is this project?

Nestar is the frontend of a real-estate website for buying and selling properties in South Korea. It is built with **Next.js** using the **Pages Router**, where each file in `pages/` becomes a URL.

The project is at an early stage. Routing, layouts and the theme work, but most pages show placeholder text, and there is no backend connection yet.

### Technologies

| Technology | Version | Job in this project |
| --- | --- | --- |
| Next.js | 14.2.1 | Routing, server rendering, building |
| React | 18 | UI components |
| TypeScript | 5 | Type checking |
| MUI (Material UI) | 5 | Ready-made components (`Stack`, `Box`, `Container`) and the theme |
| Emotion | 11 | The CSS engine MUI uses internally |
| Sass | 1 | Global styles in `scss/` |

## 2. Folder structure

```text
nestar-demo/
├── pages/                      Routes: each file is a URL
│   ├── _app.tsx                Wraps every page (theme, global setup)
│   ├── _document.tsx           The base HTML document (SEO, favicon)
│   ├── index.tsx               /
│   ├── community/index.tsx     /community
│   ├── property/index.tsx      /property
│   ├── property/detail.tsx     /property/detail
│   └── api/hello.ts            /api/hello
├── libs/components/layout/     Reusable layouts
│   ├── LayoutHome.tsx          Layout for the home page
│   └── LayoutBasic.tsx         Layout for inner pages
├── scss/MaterialTheme/         MUI theme
│   ├── index.ts                Colors and component styles
│   ├── typography.ts           Font sizes and weights
│   ├── shadow.ts               Shadow list
│   └── styled.ts               Custom styled MUI components
├── scss/app.scss               Global SCSS entry (reset, variables)
├── public/                     Images, icons, videos
├── next.config.mjs             Next.js settings
├── tsconfig.json               TypeScript settings
└── package.json                Dependencies and commands
```

## 3. How a page is put together

Each layer wraps the next one:

```text
_document.tsx          <html>, <head>, <body>
└── _app.tsx           ThemeProvider + CssBaseline
    └── Layout         Header + Footer
        └── Page       The content of this URL
```

For example, when someone opens `/community`:

1. Next.js matches the URL to `pages/community/index.tsx`.
2. That file exports `withLayoutBasic(Community)`, so the page already has a header and footer.
3. `_app.tsx` receives it as `Component` and puts it inside the MUI theme.
4. `_document.tsx` supplies the HTML around it.
5. The browser shows the HTML, then React makes it interactive. This last step is called **hydration**.

## 4. `pages/`: routing

Files starting with `_` are special and are not URLs.

| URL | File | Layout | Rendering |
| --- | --- | --- | --- |
| `/` | `pages/index.tsx` | Home | Static |
| `/community` | `pages/community/index.tsx` | Basic | Static |
| `/property` | `pages/property/index.tsx` | None | Static |
| `/property/detail` | `pages/property/detail.tsx` | None | Static |
| `/api/hello` | `pages/api/hello.ts` | None | API route |

- **Static** means the HTML is created once, during `next build`.
- **API route** means the file returns data (JSON), not a page.

### `_app.tsx`: the wrapper for every page

- `Component` is the current page, and `pageProps` is its data.
- `ThemeProvider` gives the MUI theme to every component.
- `CssBaseline` resets the browser's default styles.
- `useState(createTheme(light))` keeps the theme in state, so a dark mode could be added later.

Global tools such as Redux, Apollo or Socket.io would also go here.

### `_document.tsx`: the HTML skeleton

It sets the page language, SEO description, keywords and favicon. It renders **only on the server**, so `onClick`, `useState` and similar code do not work here.

- `<Main />` is where the page appears.
- `<NextScript />` loads the JavaScript that Next.js needs.

## 5. `libs/components/layout/`: layouts

Both layouts are **Higher-Order Components (HOCs)**: functions that take a component and return a new component with something added.

```tsx
const withLayoutBasic = (Component: any) => {
  return (props: any) => (
    <Stack id="pc-wrap">
      <Stack>Header Basic</Stack>
      <Stack id="main">
        <Component {...props} />   {/* your page goes here */}
      </Stack>
      <Stack>Footer</Stack>
    </Stack>
  );
};
```

(Simplified: the real file also sets the page title and colors.)

To use a layout, wrap the page when exporting it:

```tsx
export default withLayoutBasic(Community);
```

`{...props}` matters because it passes data, such as the result of `getServerSideProps`, through the layout to the page.

There are two layouts because the home page will normally need a different header, such as a large banner with search. Today the only difference is the header text.

## 6. `scss/MaterialTheme/`: design system

Despite the folder name, these are TypeScript files, not SCSS.

- **`index.ts`** exports `light`, the main theme. `palette` holds the colors (primary red `#E92C28`, secondary blue `#1646C1`), and `components` changes the default look of MUI components.
- **`typography.ts`** sets the size and weight of `h1`–`h6`, body text and buttons.
- **`shadow.ts`** lists 25 shadows, one for each MUI elevation level (0–24).
- **`styled.ts`** contains custom components such as `IOSSwitch`, `RippleBadge` and `AdminDrawer`. No page uses them yet.

The benefit is that changing a color in one place updates every component that uses the theme:

```tsx
<Button color="primary" variant="contained">Buy</Button>
```

## 7. `public/`: static files

Files here are served from the site root, so leave `public` out of the path:

```text
public/img/logo/logoWhite.svg  →  /img/logo/logoWhite.svg
```

## 8. Configuration and commands

- **`next.config.mjs`**: `reactStrictMode` helps find bugs by running some code twice in development.
- **`tsconfig.json`**: `strict` turns on strong type checking. The `@/*` path means "project root", so you can write `@/libs/...` instead of `../../libs/...`.

| Command | What it does |
| --- | --- |
| `yarn install` | Installs dependencies |
| `yarn dev` | Starts development at http://localhost:3000 |
| `yarn build` | Creates the production build |
| `yarn start` | Runs the production build |
| `yarn lint` | Runs ESLint (Next.js asks to set it up the first time) |

## 9. Known issues

1. **Custom shadows are ignored.** The theme uses the key `shadow`, but MUI expects `shadows`.
2. `palette.type` is the old MUI v4 name. In v5 it is `palette.mode`. Nothing looks wrong now because light is the default.
3. `// @ts-ignore` in `_app.tsx` hides type errors in the theme.
4. The two layouts are almost identical and use `any` types.
5. `public/video` is large (about 96 MB), which makes cloning slow.

## 10. Suggested next steps

1. Fix the issues above.
2. Create real `Header` and `Footer` components and use them in both layouts.
3. Add navigation with `next/link`.
4. Replace `/property/detail` with a dynamic route, `pages/property/[id].tsx`, so each property has its own URL.
5. Connect the backend and show real data.

## 11. Pages Router vs App Router

Next.js has two routing systems. **This project uses the Pages Router** (`pages/`). The newer one is the **App Router** (`app/`).

### The same page in both routers

Pages Router: data is loaded in a separate function, then passed to the page as props.

```tsx
// pages/property/[id].tsx
export async function getServerSideProps({ params }) {
  const property = await getProperty(params.id);
  return { props: { property } };
}

export default function PropertyPage({ property }) {
  return <h1>{property.title}</h1>;
}
```

App Router: the component is `async` and loads its own data.

```tsx
// app/property/[id]/page.tsx
export default async function PropertyPage({ params }) {
  const { id } = await params;
  const property = await getProperty(id);
  return <h1>{property.title}</h1>;
}
```

(`getProperty` is an example function, and types are left out to keep this short.)

### Main differences

| Topic | Pages Router | App Router |
| --- | --- | --- |
| `/property` is made by | `pages/property/index.tsx` | `app/property/page.tsx` |
| What becomes a URL | Almost every file in `pages/` | Only folders with a `page` file (or `route` file for APIs) |
| Global wrapper | `_app.tsx` and `_document.tsx` | One root `app/layout.tsx` |
| Layouts | You build them yourself (HOC or `getLayout`) | Built in with `layout.tsx`, and they can be nested |
| Components | All are sent to the browser and hydrated | Server Components by default |
| `useState`, `onClick` | Work in any page | Need `"use client"` at the top of the file |
| Loading data | `getServerSideProps`, `getStaticProps` | `await` inside the component |
| Loading and error UI | Mostly built by hand | `loading.tsx` and `error.tsx` files |
| Page title and SEO | `next/head` | `metadata` export |
| API endpoints | `pages/api/*.ts` | `route.ts` files |
| `useRouter` comes from | `next/router` | `next/navigation` |

### Advantages of each

**Pages Router**

- Easier to learn: one file is one page, and there is no server/client component split.
- `useState` and `onClick` work everywhere without `"use client"`.
- Libraries that depend on React state or context, such as MUI and Redux, need less special setup.
- Many existing projects and tutorials use it.

**App Router**

- Can send less JavaScript to the browser, because Server Components stay on the server.
- Nested layouts keep their state when you move between pages.
- Can **stream** a page: show the ready parts first and the slow parts later.
- Secrets and database calls can be used directly in Server Components.
- Gets the newest Next.js and React features.

**The cost of each:** the Pages Router misses the newest features. The App Router has more to learn, especially caching and the server/client split.

### Which one should you use?

- **This project:** stay with the Pages Router for now. The project is already built this way, and it is good for learning the basics.
- **A new project:** choose the App Router. The Next.js documentation recommends it, although the Pages Router is still supported.

### Important to know

1. **Both can work in one project**, so you can move one page at a time.
2. **The same URL cannot exist in both.** Having `pages/index.tsx` and `app/page.tsx` together causes a "Conflicting app and page file" error.
3. **Moving between the two routers reloads the whole page**, which is slower than normal navigation.
4. **Be careful with tutorials.** If you see `"use client"`, `next/navigation` or `page.tsx`, it is for the App Router. If you see `getServerSideProps` or `next/router`, it is for the Pages Router.
5. **`"use client"` does not mean "browser only".** These components are still rendered to HTML on the server for the first load.
6. **HOC layouts lose their state.** In this project, each `withLayoutBasic(...)` call creates a new component, so React rebuilds the header and footer on every page change. Text typed in a header search box would disappear. The `getLayout` pattern fixes this while keeping the Pages Router.

### Fun facts

- Next.js was first released in **October 2016**. The App Router arrived in version 13 (2022) and became stable in 13.4 (2023).
- The brackets really are part of the file name: `[id].tsx` and `[...slug].tsx` are valid names on your disk.
- With double brackets, `[[...slug]].tsx` also matches `/docs` itself.
- In the App Router, a folder in parentheses is invisible in the URL: `app/(shop)/cart/page.tsx` becomes `/cart`.
- The code inside `getServerSideProps` is removed from the JavaScript sent to the browser, so visitors never see it.
- `console.log` in a page can print in **two places**: the terminal (server) and the browser.
