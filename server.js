const http = require("http");
const { errHandle, errDelHandle } = require("./errHandle.js");

// 創造隨機id
const crypto = require("crypto");
// const newId = crypto.randomUUID();

// 建立待辦事項陣列，預設為空
const todos = [];

const serverListener = (req, res) => {
  // 處理上傳資料
  let body = "";

  req.setEncoding("utf8");

  req.on("data", (chunk) => {
    console.log(chunk);
    body += chunk;
  });

  // 處理ＡＰＩ

  const headers = {
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, Content-Length, X-Requested-With",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "PATCH, POST, GET,OPTIONS,DELETE",
    "Content-Type": "application/json",
  };

  // GET讀取待辦事項
  if (req.url === "/todos" && req.method === "GET") {
    res.writeHead(200, { headers });
    res.write(
      JSON.stringify({
        status: "success",
        message: "Hello, my Lord!",
        data: {
          todos,
        },
      }),
    );
    res.end();
  }

  // POST新增待辦事項
  else if (req.url === "/todos" && req.method === "POST") {
    req.on("end", () => {
      try {
        const title = JSON.parse(body).title;
        console.log(title);

        // 如果沒有tilte，回傳錯誤訊息
        if (!title) {
          errHandle(res);
          return;
        }

        const newTodo = {
          id: crypto.randomUUID(),
          title,
        };

        todos.push(newTodo);

        res.writeHead(200, { headers });
        res.write(
          JSON.stringify({
            status: "success",
            message: "Todo added successfully.",
            data: {
              todos,
            },
          }),
        );
        res.end();
      } catch (err) {
        errHandle(res);
      }
    });
  }

  // DELETE刪除所有待辦事項
  else if (req.url === "/todos" && req.method === "DELETE") {
    try {
      todos.length = 0; // 清空陣列

      res.writeHead(200, { headers });
      res.write(
        JSON.stringify({
          status: "success",
          message: "All todos deleted successfully.",
          data: {
            todos,
          },
        }),
      );
      res.end();
    } catch (err) {
      errDelHandle(res);
    }
  }

  // DELETE刪除單一待辦事項
  else if (req.url.startsWith("/todos/") && req.method === "DELETE") {
    try {
      const id = req.url.split("/").pop();
      const index = todos.findIndex((todo) => todo.id === id);
      console.log(id, index);
      if (index === -1) {
        errDelHandle(res);
        return;
      }
      todos.splice(index, 1); // 刪除索引開始的第一筆資料
      res.writeHead(200, { headers });
      res.write(
        JSON.stringify({
          status: "success",
          message: "The todo deleted successfully.",
          data: {
            todos,
          },
        }),
      );
      res.end();
    } catch (err) {
      errDelHandle(res);
    }
  }

  // PATCH更新單一待辦事項
  else if (req.url.startsWith("/todos/") && req.method === "PATCH") {
    req.on("end", () => {
      try {
        const todo = JSON.parse(body).title;
        const id = req.url.split("/").pop();
        const index = todos.findIndex((todo) => todo.id === id);
        console.log(id, index);
        if (index === -1) {
          errHandle(res);
          return;
        }
        todos[index].title = todo; // 更新索引的title
        res.writeHead(200, { headers });
        res.write(
          JSON.stringify({
            status: "success",
            message: "The todo updated successfully.",
            data: {
              todos,
            },
          }),
        );
        res.end();
      } catch (err) {
        errHandle(res);
      }
    });
  }

  // OPTIONS請求，回傳允許的HTTP方法
  else if (req.method === "OPTIONS") {
    res.writeHead(204, { headers });
    res.end();
  } else {
    res.writeHead(404, { headers });
    res.write(
      JSON.stringify({
        status: "error",
        message: "Page not found.",
      }),
    );
    res.end();
  }
};
const server = http.createServer(serverListener);

server.listen(process.env.PORT || 3005);
