import baseUrl from "../Constants/baseUrl.js"

const get = async (endpoint, page) => {
  try {
    const response = await fetch(`${baseUrl}${endpoint}?_page=${page}&_limit=10`);

    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('GET error:', error);
    throw error;
  }
};

export default get;
