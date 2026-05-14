const BASE_URL = "http://localhost:8080/api";

const getToken = () => localStorage.getItem("token");

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

export const registerUser = async (data) => {
  const res = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const loginUser = async (data) => {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getUsers = async () => {
  const res = await fetch(`${BASE_URL}/users/all`, {
    headers: authHeaders(),
  });

  return res.json();
};

export const getJobs = async () => {
  const res = await fetch(`${BASE_URL}/jobs/all`, {
    headers: authHeaders(),
  });

  return res.json();
};

export const createJob = async (data) => {
  const res = await fetch(`${BASE_URL}/jobs/create`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  return res.json();
};

export const applyJob = async (jobId, candidateId) => {
  const res = await fetch(`${BASE_URL}/applications/apply`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      jobId,
      candidateId,
    }),
  });

  return res.json();
};

export const getApplications = async () => {
  const res = await fetch(`${BASE_URL}/applications/all`, {
    headers: authHeaders(),
  });

  return res.json();
};

export const createProfile = async (data) => {
  const res = await fetch(`${BASE_URL}/profiles/create`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getProfiles = async () => {
  const res = await fetch(`${BASE_URL}/profiles/all`, {
    headers: authHeaders(),
  });

  return res.json();
};