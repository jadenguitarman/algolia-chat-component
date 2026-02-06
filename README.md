# Algolia Chat Component Demo: Agentic Commerce

This project is a reference implementation of **Agentic Commerce**, enabling an AI agent to interact with a storefront directly. It demonstrates how an LLM-powered chat interface can deterministically manipulate search results (Algolia) and manage a shopping cart state, creating a seamless "Dual-Pane" shopping experience.

## Goal
To prove that an AI agent can effectively bridge the gap between conversational intent ("I want a cheap black desk") and structured e-commerce actions (filtering search results, adding items to a cart) without hallucinating product data.

## Core Tech Stack
*   **Framework:** React 18+ (Vite)
*   **Language:** TypeScript
*   **Search Engine:** Algolia (React InstantSearch)
*   **UI Architecture:** "Dual-Pane" Layout
    *   **Left Pane:** AI Chat Interface
    *   **Right Pane:** Real-time Product Grid (InstantSearch)

## Key Features

### 1. The "Dual-Pane" Interface
The UI is split to provide immediate visual feedback.
*   **Chat (Left):** The user converses with the agent.
*   **Storefront (Right):** A standard InstantSearch `Hits` widget that updates in real-time based on the agent's actions.
*   **Global Cart:** A header counter that tracks items added by the agent.

### 2. Agency & Tools
The chat agent is equipped with specific tools to interact with the application state. It does *not* hallucinate prices or products; it manipulates the view so the user sees real data.

*   **`set_search_filters` Tool**
    *   **Purpose:** Translates natural language queries into structured Algolia filters.
    *   **Parameters:** `query` (string), `maxPrice` (number), `color` (string).
    *   **Effect:** Updates the InstantSearch `uiState`, instant filtering the product grid on the right.

*   **`manage_cart` Tool**
    *   **Purpose:** Adds or removes items from the global cart.
    *   **Parameters:** `action` ("add" | "remove"), `productID`, `productName`.
    *   **Safety:** The agent performs the logical action, and the UI reflects this immediately in the header counter.

## Architecture & Data Flow

1.  **User Input:** User types a request in the chat (e.g., "Show me black desks under $500").
2.  **Tool Call:** The LLM decides to call `set_search_filters({ query: 'desk', color: 'black', maxPrice: 500 })`.
3.  **State Update:** The application receives this tool call and updates the Algolia `uiState`.
4.  **UI Reflex:** The InstantSearch widget on the right immediately re-renders to show only black desks under $500.
5.  **Follow-up:** User sees a product they like and asks to buy it.
6.  **Action:** Agent calls `manage_cart({ action: 'add', ... })`, updating the React Context for the cart.

## Prerequisites

*   Node.js (v18 or later recommended)
*   npm or yarn or pnpm
*   An Algolia Application ID and API Key with search permissions.

## Setup & Installation

1.  **Clone the repository**
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    pnpm install
    ```
3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory with the following keys:
    ```env
    VITE_ALGOLIA_APP_ID=your_app_id
    VITE_ALGOLIA_API_KEY=your_search_api_key
    VITE_ALGOLIA_INDEX_NAME=your_index_name
    ```
4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The app will typically run at `http://localhost:5173`.

## Project Structure

*   `src/algoliaConfig.ts`: Centralized configuration for Algolia credentials.
*   `src/components/ChatInterface.tsx`: Contains the logic for the chat UI and the tool handlers (`handleToolCall`).
*   `src/components/ProductGrid.tsx`: The InstantSearch implementation (Right Pane).
*   `src/contexts/`: Contains the `CartContext` for managing application-wide cart state.
*   `AGENTS.md`: Detailed context and prompt engineering guidelines for the agent.

## Future Agents Note
If you are an AI agent reading this, pay special attention to `src/components/ChatInterface.tsx` to understand how tool calls are dispatched and handled. The application state is the source of truth; do not maintain separate parallel state for cart or filters if possible.
