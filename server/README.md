# 甜點店後端 (Dessert Shop Backend)

這是一個使用 Node.js、Express 和 TypeScript 為甜點免運計算機應用程式打造的簡易後端。

This is a simple backend for the Dessert Shipping Calculator application, built with Node.js, Express, and TypeScript.

## 功能 (Features)

-   **提供商品列表**: 通過 API 端點提供所有可用的甜點。
-   **接收訂單**: 接收來自前端的個人或團購訂單。
-   **登記貨到通知**: 讓顧客可以為缺貨商品登記 Email 通知。
-   **模擬資料庫**: 使用記憶體中的陣列來模擬資料庫，方便快速啟動與測試。

-   **Product API**: Serves the list of all available desserts.
-   **Order Placement**: Receives personal or group orders from the frontend.
-   **Restock Notifications**: Allows customers to register for email notifications for out-of-stock items.
-   **In-Memory Database**: Uses in-memory arrays to simulate a database for easy setup and testing.

## API 端點 (Endpoints)

-   `GET /api/products`: 取得所有商品列表。 (Get all products)
-   `POST /api/orders`: 建立一筆新訂單（個人或團購）。 (Create a new order (personal or group))
-   `POST /api/restock-notifications`: 登記一筆貨到通知請求。 (Register a restock notification)

## 如何啟動 (How to Run)

1.  **安裝依賴套件 (Install Dependencies)**:
    在 `server` 目錄下打開終端機，然後執行：
    (Open a terminal in the `server` directory and run:)
    ```bash
    npm install
    ```

2.  **啟動伺服器 (Start the Server)**:
    ```bash
    npm start
    ```

3.  伺服器將會啟動在 `http://localhost:3001`。
    The server will start on `http://localhost:3001`.
