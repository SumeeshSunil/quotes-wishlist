# Quotes App — Workflow

## Overview

A React + Redux app that fetches quotes from an API, lets the user add/remove
them from a wishlist, and reflects wishlist state across pages via Redux.

## Flow diagram

```mermaid
flowchart TD
    Z[App loads] --> Z1[store reads localStorage 'wishlist']
    Z1 --> Z2[preloadedState.wishlist]
    A[QuotesPage mounts] --> B[useEffect: fetch dummyjson.com/quotes]
    B --> C[dispatch setQuotes]
    C --> D[Redux: quotes slice updated]
    D --> E[Grid of QuoteCard rendered]
    E --> F[AddToWishButton checks wishlist.some id match]
    F -->|not in wishlist| G[Show 'Add To Wish' button]
    F -->|already in wishlist| H[Show heart icon]
    G --> I[User clicks Add To Wish]
    I --> J[dispatch addToWishlist]
    J --> K[Redux: wishlist slice pushes item]
    K --> S[store.subscribe writes wishlist to localStorage]
    K --> L[Header count updates - wishlist.length]
    K --> M[User visits WislistPage]
    M --> N[Reads wishlist from store]
    N --> O[Renders QuoteCard + RemoveFromWishButton]
    O --> P[User clicks Remove]
    P --> Q[dispatch removeFromWishlist id]
    Q --> R[Redux: wishlist slice filters item out]
    R --> S
    R --> L
```

## Components

| Component | Responsibility |
|---|---|
| `QuotesPage` | Fetches quotes on mount, dispatches `setQuotes`, renders a grid of `QuoteCard` with an `AddToWishButton` passed in via the `button` prop |
| `QuoteCard` | Pure display component — shows quote text, author, and renders whatever is passed as `button` |
| `AddToWishButton` | Reads `wishlist` from Redux, checks if the current quote is already added, shows either an "Add To Wish" button or a ❤️ |
| `WislistPage` | Reads `wishlist` from Redux, renders `QuoteCard` with a `RemoveFromWishButton` passed in via `button` |
| `RemoveFromWishButton` | Dispatches `removeFromWishlist(quote.id)` |
| `Header` | Reads `wishlist.length` from Redux to show a live wishlist count |

## Redux state

```
state.quotes.quotes   -> array of quotes fetched from the API
state.wishlist         -> array of quotes the user added to their wishlist
```
