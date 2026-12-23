# Project Structure

`rn_commerce_sat_c20` is a React Native e-commerce app (login, home, cart) written in TypeScript.
It talks to `https://ecommerce.routemisr.com/api/v1/`.

_Snapshot: 2026-12-22, branch `sat-tue/main`, including uncommitted work. Update this file when folders, routes, endpoints or conventions change._

## Stack

| Concern | Library |
|---|---|
| Runtime | React Native 0.88.1, React 19.3.0, Node >= 22.11 |
| Navigation | React Navigation 7 (native stack, bottom tabs) |
| Global state | Redux Toolkit 2 + React Redux 9 |
| HTTP | Axios |
| Storage | AsyncStorage (auth token) |
| UI extras | Reanimated 4, reanimated-carousel, gesture-handler, safe-area-context, toast-message |
| Tooling | TypeScript 6, ESLint (`@react-native`), Prettier 2, Jest |

## Folder tree

```
.
├── index.js                     # registers App
├── App.tsx                      # Redux Provider → GestureHandlerRootView → SafeAreaProvider → RootNavigation + Toast
├── __tests__/App.test.tsx       # only test (render smoke test)
├── android/  ios/               # native projects
└── src/
    ├── api/model/               # shared response types: Categories, Products, MetaData (+ mock data)
    ├── assets/                  # PNG icons and images
    ├── components/              # AppTextField (generic input)
    ├── core/                    # ApiClient, TokenStorage, AppColors, AppTextStyles, validators
    ├── features/
    │   ├── auth/
    │   │   ├── api/             # AuthApis.ts
    │   │   ├── model/           # AuthResponse.ts
    │   │   └── screens/login/   # LoginScreen.tsx
    │   ├── cart/
    │   │   ├── api/             # CartApis.ts
    │   │   ├── model/           # CartResponse.ts, ShippingAddress.ts
    │   │   ├── screens/cart/    # CartScreen, CartItemCard, CartShimmer, AddressBottomSheet
    │   │   └── slice/           # CartSlice.ts
    │   ├── commerce/
    │   │   ├── api/             # HomeApis.ts
    │   │   └── screens/main_tabs/
    │   │       ├── MainTabsScreen.tsx
    │   │       └── tabs/home/   # HomeTab.tsx + components/ (search row, carousel, categories, products, shimmers)
    │   └── common/
    │       ├── components/      # ProductCard.tsx (exports ProductItem), QuantityControl.tsx, Shimmer.tsx
    │       └── model/           # CustomApiError.ts
    ├── navigation/              # RootNavigation.tsx
    └── store/                   # AppStore.ts, hooks.ts
```

## Layers and data flow

Two patterns are in use:

```
Local data   : Component (useState + useEffect) → features/<x>/api → core/ApiClient → server
Shared state : Component → useAppDispatch(thunk) → slice → features/<x>/api → core/ApiClient
                        ← useAppSelector(selector) ← store
```

Use local state when one component owns the data (categories, products).
Use a slice when several places read or change it (cart).

## Navigation

- Root stack (`RootStackParams`): `Login`, `Main`, `Cart`. The initial route depends on the saved token. `Cart` opens from the cart icon on Home.
- `Main` is a bottom tab navigator: `Home`, `Categories`, `WishList`, `Profile`. **All four currently render `HomeTab`.**

## API endpoints

| Function | Method and path | File |
|---|---|---|
| `login` | `POST auth/signin` (saves the token) | `features/auth/api/AuthApis.ts` |
| `getCategories` | `GET categories` | `features/commerce/api/HomeApis.ts` |
| `getProducts` | `GET products` | `features/commerce/api/HomeApis.ts` |
| `getCart` | `GET cart` | `features/cart/api/CartApis.ts` |
| `addToCart` | `POST cart`, then `GET cart` | `features/cart/api/CartApis.ts` |
| `removeFromCart` | `DELETE cart/:productId` | `features/cart/api/CartApis.ts` |
| `updateCartQty` | `PUT cart/:productId` | `features/cart/api/CartApis.ts` |
| `placeOrder` | `POST orders/:cartId` (body `{shippingAddress}`) | `features/cart/api/CartApis.ts` |

Authentication is sent in a `token` header, added by a request interceptor in `core/ApiClient.ts`.

## Cart state (`state.cart`)

| Field | Meaning |
|---|---|
| `response` | last `CartResponse` from the server |
| `loading` | initial cart fetch in progress |
| `error` | set when the initial cart fetch fails |
| `updatingIds` | product ids with a cart request in flight |

Thunks: `getCartThunk`, `addToCartThunk`, `updateCartCountThunk`, `removeFromCartThunk`, `placeOrderThunk` (empties the cart). Selector: `selectCartProductCount`.

## Conventions

- Feature folders: `src/features/<feature>/{api,model,slice,screens,components}`.
- File names: `PascalCase` for components, APIs, models and slices (`CartApis.ts`, `CartSlice.ts`). `src/store/hooks.ts` is the exception.
- Imports: `@/src/...` with the file extension. Images: `require('@assets/<name>.png')`. Older files still use relative paths.
- Styling: `StyleSheet.create`, colors from `appColors`, text from `appTextStyles`.
- Redux: use `useAppDispatch` and `useAppSelector` from `src/store/hooks.ts`.
- API functions return typed data; callers handle errors (`CustomApiError` + Toast, as in `LoginScreen`).

## Commands

| Task | Command |
|---|---|
| Metro | `npm start` |
| Run | `npm run ios` / `npm run android` |
| Type check | `npx tsc --noEmit --ignoreDeprecations 6.0` |
| Lint | `npm run lint` |
| Test | `npm test` |

## Health baseline (2026-12-22)

| Check | Result |
|---|---|
| Type check | Passes with `--ignoreDeprecations 6.0`. Without it, the deprecated `baseUrl` option fails the run. |
| Lint (`App.tsx src __tests__`) | 3 errors (unused imports), 26 warnings |
| Jest | Fails: `react-native-gesture-handler` ESM is not transformed, so no tests run |

## Known issues

Found by reading the code; not reproduced on a device.

| # | Issue | Where |
|---|---|---|
| 1 | The token header is added only inside `if (__DEV__)`, so release builds send no token and cart requests would be rejected | `core/ApiClient.ts` |
| 2 | Request and response logging includes login passwords and tokens (dev builds) | `core/ApiClient.ts` |
| 4 | `useEffect` has no dependency array, so the cart is refetched on every render | `MainTabsScreen.tsx` |
| 5 | `navigate("Main")` after login keeps Login in the stack, so the user can go back to it | `LoginScreen.tsx` |
| 6 | Categories and products have no error handling; add-to-cart errors on Home are not shown | home components, `CartSlice.ts` |
| 7 | `tsconfig.json` maps `@assets/*` to `./assets/*`, but Babel maps it to `./src/assets` | `tsconfig.json` |
| 8 | Both `package-lock.json` and `yarn.lock` are present | repo root |
