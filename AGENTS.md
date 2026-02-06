# AGENTS.md: Contextual E-Commerce Automation Demo

## Project Goal

Create a functional "Agentic Commerce" demo using **Algolia InstantSearch** and the **Algolia Chat Component**. The demo must prove that the chat agent can manipulate the search state and execute cart actions deterministically.

## 1. Core Tech Stack

* **Framework:** React (Vite)
* **Search Engine:** Algolia (InstantSearch.js / React InstantSearch)
* **UI Components:** Algolia Chat Component, Standard InstantSearch Widgets (Hits, RefinementList, SearchBox).
* **State Management:** React `useState` for the Cart; InstantSearch `uiState` for filters.

## 2. Functional Requirements

### A. The "Dual-Pane" Interface

* **Left Pane (Chat):** The primary interaction point.
* **Right Pane (Storefront):** A standard product grid (`Hits`) that updates in real-time based on what happens in the chat.
* **Global Header:** A Cart counter that increments when the agent "acts."

### B. Tool Implementation (The "Doing")

The agent must be configured with two specific tools:

1. **`set_search_filters`**
* **Arguments:** `query` (string), `maxPrice` (number), `color` (string).
* **Logic:** Maps these directly to the Algolia `uiState`.
* **Validation:** If the user says "cheap," the agent must map this to a numeric `maxPrice` (e.g., 500) rather than passing the word "cheap" to the index.


2. **`manage_cart`**
* **Arguments:** `action` ("add" | "remove"), `productID` (string), `productName` (string).
* **Logic:** Updates a local `cart` state.
* **Safety Gate:** The agent *must* present a "Confirm Purchase/Add" button in the chat UI rather than executing the state change silently.



## 3. Example Interaction Flow (The Test Case)

To verify the implementation, the following flow must work:

1. **User:** "Find me a black standing desk under $800."
2. **Agent:** Calls `set_search_filters`. The Product Grid on the right filters instantly.
3. **Agent:** "I found [Product X] and [Product Y]. [Product X] is better for small spaces. Should I add it to your cart?"
4. **User:** "Yes, please."
5. **Agent:** Triggers the `manage_cart` tool. The Header Cart count moves from 0 to 1.

## 4. Constraint Checklist for Implementation

* **No Autonomy:** The agent cannot add to cart without a UI confirmation step.
* **Deterministic:** All product data (price, availability) must come from the Algolia Hit, not the LLM's memory.
* **State Sync:** If the user manually clicks a filter in the Right Pane, the Chat Component must be aware of the new `uiState`.

## 5. File Structure Suggestion

```text
/src
  /components
    ChatInterface.tsx    <-- Logic for Tool Handlers
    ProductGrid.tsx      <-- Standard InstantSearch implementation
    StateInspector.tsx   <-- Visualizing the current JSON uiState
  App.tsx                <-- Main Layout
  algoliaConfig.ts       <-- Index credentials

```
