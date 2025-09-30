const API_URL = "http://127.0.0.1:5000";

// Helper function to get auth headers
function getAuthHeaders(includeContentType = true) {
  const token = localStorage.getItem('token');
  const headers = {};
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  if (includeContentType) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
}

export async function login(email, password, isAdmin) {
  const path = isAdmin ? "/admin/login" : "/login";
  const res = await fetch(API_URL + path, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({email, password}),
  });
  const data = await res.json();
  
  // Store token if login successful
  if (res.ok && data.token) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user_id', data.user_id);
    localStorage.setItem('role', data.role);
    localStorage.setItem('email', data.email);
  }
  
  return data;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user_id');
  localStorage.removeItem('role');
  localStorage.removeItem('email');
}

export function getCurrentUser() {
  return {
    token: localStorage.getItem('token'),
    user_id: localStorage.getItem('user_id'),
    role: localStorage.getItem('role'),
    email: localStorage.getItem('email'),
  };
}

export async function createAgent(email, password) {
  const res = await fetch(API_URL + "/admin/create_agent", {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({email, password}),
  });
  return res.json();
}

export async function onboardPerson(person) {
  const res = await fetch(API_URL + "/agent/onboard", {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(person), // No need for agent_id - token handles it
  });
  return res.json();
}

export async function getAgentDashboard(page = 1, per_page = 10) {
  const res = await fetch(
    API_URL + `/agent/dashboard?page=${page}&per_page=${per_page}`,
    {
      headers: getAuthHeaders(false),
    }
  );
  return res.json();
}

export async function getPersonDetails(person_id) {
  const res = await fetch(API_URL + `/agent/person/${person_id}`, {
    headers: getAuthHeaders(false),
  });
  return res.json();
}

export async function addReview(person_id, text) {
  const res = await fetch(API_URL + `/agent/add_review/${person_id}`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ text }), // No need for agent_id
  });
  console.log("text:", text);
  return res.json();
}

export async function uploadPhoto(person_id, file) {
  const formData = new FormData();
  formData.append("photo", file); // No need for agent_id
  
  const res = await fetch(API_URL + `/agent/upload_photo/${person_id}`, {
    method: "POST",
    headers: getAuthHeaders(false), // No Content-Type for FormData
    body: formData,
  });
  return res.json();
}

export async function getReviews(person_id, page = 1, per_page = 10) {
  const res = await fetch(
    API_URL + `/get_reviews/${person_id}?page=${page}&per_page=${per_page}`,
    {
      headers: getAuthHeaders(false),
    }
  );
  return res.json();
}

export async function getPhotos(person_id, page = 1, per_page = 10) {
  const res = await fetch(
    API_URL + `/get_photos/${person_id}?page=${page}&per_page=${per_page}`,
    {
      headers: getAuthHeaders(false),
    }
  );
  return res.json();
}

export async function getAdminAgents(page = 1, per_page = 10) {
  const res = await fetch(
    API_URL + `/admin/view_agents?page=${page}&per_page=${per_page}`,
    {
      headers: getAuthHeaders(false),
    }
  );
  return res.json();
}

export async function getAdminPerson(person_id) {
  const res = await fetch(API_URL + `/admin/view_person/${person_id}`, {
    headers: getAuthHeaders(false),
  });
  return res.json();
}