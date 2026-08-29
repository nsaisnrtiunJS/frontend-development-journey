
// 🎯 YOUR TASK (IMPORTANT)
// 🔥 Task 1:
// Predict output:
async function test() {
  console.log("A");

  await Promise.resolve();

  console.log("B");
}

test();
console.log("C");
// Output will be A > C > B 