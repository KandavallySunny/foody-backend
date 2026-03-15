// test fetch

async function testFetch() {
  try {
    const response = await fetch('http://localhost:8080/api/restaurants');
    const text = await response.text();
    console.log("Raw text length:", text.length);
    console.log("Starts with:", text.substring(0, 100));
    console.log("Ends with:", text.substring(text.length - 100));
    
    try {
      const data = JSON.parse(text);
      console.log("Successfully parsed JSON array with length:", data.length);
      console.log("First item:", data[0].name);
    } catch (e) {
      console.log("JSON Parse Error:", e.message);
    }
  } catch (err) {
    console.error("Fetch failed:", err.message);
  }
}

testFetch();
