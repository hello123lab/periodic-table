// app.js (connects both pages)
const SUPABASE_URL = "https://vtdjahtjjuoakuhcxzri.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0ZGphaHRqanVvYWt1aGN4enJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU0MTQ4MjgsImV4cCI6MjA3MDk5MDgyOH0.NZ7Rr_qUNrCBitHUqBftOPvuvCiWL4Q7Dy10htIjVqI";

// Index page search logic
if(document.getElementById("searchForm")) {
  document.getElementById("searchForm").onsubmit = async function(e) {
    e.preventDefault();
    document.getElementById("errorMsg").textContent = "";
    let val = document.getElementById("searchInput").value.trim();
    let query;
    if(!isNaN(val)) {
      query = `atomic_number=eq.${val}`;
    } else {
      query = `name=ilike.*${val}*`; // partial match, case insensitive
    }
    // Supabase REST API call
    const res = await fetch(`${SUPABASE_URL}/rest/v1/elements?${query}`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    const data = await res.json();
    if(data.length > 0) {
      localStorage.setItem("elementDetails", JSON.stringify(data[0]));
      window.location.href = "details.html";
    } else {
      document.getElementById("errorMsg").textContent = "Element not found!";
    }
  }
}

// Details page display logic
if(document.getElementById("detailsContainer")) {
  const el = JSON.parse(localStorage.getItem("elementDetails"));
  if(!el) {
    document.getElementById("detailsContainer").innerHTML = "<p>No element data found. Go to home page.</p>";
  } else {
    document.getElementById("detailsContainer").innerHTML = `
      <h2>${el.name} (${el.symbol})</h2>
      <div><strong>Atomic Number:</strong> ${el.atomic_number}</div>
      <div><strong>Group:</strong> ${el.group}</div>
      <div><strong>Atomic Weight:</strong> ${el.atomic_weight}</div>
      <div><strong>Element Weight:</strong> ${el.element_weight}</div>
      <div><strong>Description:</strong> ${el.description}</div>
      <button onclick="window.location='index.html'">Back</button>
    `;
  }
}
