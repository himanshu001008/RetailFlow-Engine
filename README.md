# RetailFlow Engine

**RetailFlow** is an interactive, educational, and operational web application built with React and Vite. It bridges the gap between abstract Computer Science algorithms and real-world e-commerce/retail use cases. 

Instead of a terminal, users can physically see how these algorithms process retail data through a beautiful React interface!

## Technology Stack
- **Frontend Framework:** React 19
- **Build Tool:** Vite 8
- **Language:** JavaScript (JSX)
- **Routing:** React Router DOM v7
- **Styling:** Custom CSS with CSS variables for theming
- **Icons & UI:** Lucide React
- **Visualizations:** Recharts for analytics, React Force Graph 2D

## Core Modules & CS Concepts

1. **Checkout Queue:** Teaches **Queues (FIFO)** by showing how customer checkouts must be processed in the exact order they arrive to maintain fairness.
2. **Money Change Undo:** Teaches **Stacks (LIFO)** by treating financial adjustments as a stack of plates—to undo an error, you pop the most recent adjustment off the top.
3. **Payment ID Checker:** Teaches **Hash Maps** by demonstrating how a system can instantly verify a specific payment out of millions.
4. **Supplier Map Hub:** Teaches **Graphs** by plotting suppliers as nodes and the logistics routes between them as connecting lines.
5. **Cheapest Shipping Route:** Teaches **Dijkstra’s Algorithm** by animating the mathematical process of finding the absolute cheapest, shortest path across the supplier graph.
6. **Warehouse Balancer:** Teaches **Bin Packing (Greedy Algorithms)** by calculating the most efficient way to stack differently sized packages into delivery trucks.
7. **Invoice Value Sorter:** Teaches **Sorting Algorithms** by animating how algorithms systematically organize invoices by value.

## Running Locally

To run the Retail Flow Engine locally:

1. Clone the repository
2. Install dependencies:
```bash
npm install
```
3. Start the dev server:
```bash
npm run dev
```
