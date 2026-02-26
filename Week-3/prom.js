function getData(callback) {
  console.log("Start fetching...");

  setTimeout(() => {
    const data = "User data received!";
    callback(data);
  }, 2000);

  console.log("Fetching in progress...");
}

getData(function (result) {
  console.log(result);
});
