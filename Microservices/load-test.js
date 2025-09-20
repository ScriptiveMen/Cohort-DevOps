const autocannon = require("autocannon");

const apis = [
  `http://localhost:3000/`,
  `http://localhost:3001/about`,
  `http://localhost:3002/contact`,
];

function runTest(url) {
  return new Promise((resolve) => {
    const result = { url, sucess: 0 };
    const instance = autocannon({ url, connections: 300, duration: 60 });

    instance.on("response", (_, statusCode) => {
      if (statusCode >= 200 && statusCode < 300) result.sucess++;
    });

    instance.on("done", () => resolve(result));
  });
}

async function main() {
  // Run all the apis at the same time
  const results = await Promise.all(apis.map(runTest));

  //   Sum only sucessful requests
  const totalSucess = results.reduce((acc, r) => acc + r.sucess, 0);

  console.log("\n========= Total Sucessful Requests ========");
  console.log(totalSucess);
}

main();
