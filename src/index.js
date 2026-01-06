import HashMap from "./hashmap.js";

console.log("=== Testing HashMap ===");

const test = new HashMap(0.75, 16);

console.log("\n1. Populating HashMap...");

const entries = [
  ["apple", "red"],
  ["banana", "yellow"],
  ["carrot", "orange"],
  ["dog", "brown"],
  ["elephant", "gray"],
  ["frog", "green"],
  ["grape", "purple"],
  ["hat", "black"],
  ["ice cream", "white"],
  ["jacket", "blue"],
  ["kite", "pink"],
  ["lion", "golden"],
];

entries.forEach(([key, value]) => {
  test.set(key, value);
});

console.log(`After initial population:`);
console.log(`Size: ${test.length()}`);
console.log(`Capacity: ${test.capacity}`);
console.log(`Load: ${(test.length() / test.capacity).toFixed(2)}`);

// Display all entries
console.log("\n2. All entries:");
console.log(test.entries());

// Test overwriting values
console.log("\n3. Testing overwrite...");
test.set("apple", "green");
test.set("banana", "brown");

console.log(`After overwrite - Size: ${test.length()}`);
console.log(`Apple is now: ${test.get("apple")}`);
console.log(`Banana is now: ${test.get("banana")}`);

// Test get, has, remove
console.log("\n4. Testing get, has, remove...");
console.log(`Has 'carrot': ${test.has("carrot")}`);
console.log(`Get 'carrot': ${test.get("carrot")}`);
console.log(`Remove 'carrot': ${test.remove("carrot")}`);
console.log(`Has 'carrot' after removal: ${test.has("carrot")}`);
console.log(`Size after removal: ${test.length()}`);

// Test triggering resize
console.log("\n5. Testing resize trigger...");
console.log(`Current capacity before adding 13th item: ${test.capacity}`);

test.set("moon", "silver");

console.log(`After adding 'moon':`);
console.log(`Size: ${test.length()} `);
console.log(`Capacity: ${test.capacity}`);
console.log(`Load: ${(test.length() / test.capacity).toFixed(2)}`);

console.log("\n6. Testing all methods after resize...");

console.log(`Keys: ${test.keys()}`);

console.log(`Values: ${test.values()}`);
console.log(`Get 'moon': ${test.get("moon")}`);
console.log(`Get 'grape': ${test.get("grape")}`);
console.log(`Has 'lion': ${test.has("lion")}`);
console.log(`Has 'tiger': ${test.has("tiger")}`);

console.log("\n7. Testing clear...");
test.clear();
console.log(`After clear - Size: ${test.length()}`);
console.log(`After clear - Keys: ${test.keys()}`);

console.log("\n8. Testing edge cases...");
try {
  test.set(123, "number");
} catch (e) {
  console.log(`Error setting non-string key: ${e.message}`);
}

console.log("\n9. Testing collision handling...");
const smallMap = new HashMap(0.75, 4);
smallMap.set("a", "first");
smallMap.set("e", "second");
smallMap.set("i", "third");
console.log(`Small map entries: ${JSON.stringify(smallMap.entries())}`);
console.log(
  `Small map buckets:`,
  smallMap.buckets.filter((b) => b !== null)
);

console.log("\n=== All tests completed ===");
