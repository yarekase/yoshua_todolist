function errHandle(res) {
  const headers = {
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, Content-Length, X-Requested-With",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "PATCH, POST, GET,OPTIONS,DELETE",
    "Content-Type": "application/json",
  };

  res.writeHead(400, { headers });
  res.write(
    JSON.stringify({
      status: "error",
      message: "欄位填寫錯誤，請檢查後重新輸入",
    }),
  );
  res.end();
}

function errDelHandle(res) {
  const headers = {
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, Content-Length, X-Requested-With",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "PATCH, POST, GET,OPTIONS,DELETE",
    "Content-Type": "application/json",
  };

  res.writeHead(400, { headers });
  res.write(
    JSON.stringify({
      status: "error",
      message: "刪除失敗，請檢查後重新輸入",
    }),
  );
  res.end();
}

module.exports = {
  errHandle,
  errDelHandle,
};
